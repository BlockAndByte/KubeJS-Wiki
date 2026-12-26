"""Validate reader-facing syntax without relying on the historical migration files."""
import sys,re,collections
from pathlib import Path
HEADER='| Argument | Value in this example | Purpose |'
SEP='| --- | --- | --- |'
def parameters(sig):
 sig=re.sub(r"\['[^']+'\]",'selector',sig)
 return re.findall(r'(?<![\w$.])[A-Za-z_$][\w$]*(?=\s*[,\)])',sig.replace('=> boolean',''))
def validate(s):
 chunks=re.split(r'\n\s*\n',s.strip())
 assert chunks and chunks[0],'Empty syntax'
 tables=0
 for i,b in enumerate(chunks):
  if b.startswith('|'):
   assert i and re.fullmatch(r'`[^`\n]+\)`',chunks[i-1]),'Table needs a signature'
   lines=b.splitlines()
   assert lines[:2]==[HEADER,SEP] and len(lines)>2,'Incorrect argument headers'
   keys=[]
   for line in lines[2:]:
    parts=line.split('|')
    assert len(parts)==5 and not parts[0] and not parts[-1] and all(x.strip() for x in parts[1:4]),'Malformed row'
    assert 'shown in the example' not in parts[2].lower(),'Supply the example value'
    label=parts[1].strip()
    assert re.fullmatch(r'`[\w.$]+(?: \(\d+\))?`',label),label
    keys.append(label.strip('`').split('.')[-1].split(' ')[0])
    assert not ('callback'==keys[-1] and re.fullmatch(r"`(?:true|false|[0-9]+|'[^']*')`",parts[2].strip())),'Literal labelled as callback'
   assert parameters(chunks[i-1])==keys,('Mismatch',chunks[i-1],keys)
   tables+=1
  elif re.fullmatch(r'`[^`\n]+\)`',b):
   args=parameters(b)
   if args:
    j=i+1
    while j<len(chunks) and re.fullmatch(r'`[^`\n]+\)`',chunks[j]):
     assert chunks[j].split('(')[0]==b.split('(')[0] and parameters(chunks[j])[:len(args)]==args,'Unrelated overloads'
     j+=1
    assert j<len(chunks) and chunks[j].startswith(HEADER),'Missing argument table'
   else:assert len(chunks)>1,'Explain calls without arguments'
 assert not tables or chunks[0].startswith('`'),'Lead with signature'
 assert tables or not re.search(r'`[^`\n]*\w\([^)]',s),'Arguments require a table'
 return tables

def audit(text):
 sections=re.findall(r'(?ms)^#{2,3} Syntax *\n(.*?)(?=^#{2,3} |\Z)',text)
 if not sections and re.search(r'^```javascript',text,re.M):
  raise AssertionError('Script without syntax')
 return [validate(part) for part in sections]
def rendered(text,expected):
 tables=re.findall(r'<table\b[^>]*>(.*?)</table>',text,re.S)
 found=0
 for table in tables:
  if '>Value in this example</th>' not in table:continue
  assert re.findall(r'<th\b[^>]*>(.*?)</th>',table,re.S)==['Argument','Value in this example','Purpose'],'Rendered headers differ'
  rows=re.findall(r'<tr\b[^>]*>(.*?)</tr>',table,re.S)[1:]
  assert rows and all(len(re.findall(r'<td\b',row))==3 for row in rows),'Malformed rendered row'
  assert table.count('class="argument-value"')==len(re.findall(r'<details class="argument-value"><summary>View (?:array|object)</summary><code>.+?</code></details>',table,re.S)),'Invalid expandable value'
  found+=1
 assert found==expected and HEADER not in text,('Unrendered syntax tables',expected,found)
