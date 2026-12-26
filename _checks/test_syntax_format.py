import unittest
from syntax_format import audit, rendered, HEADER, SEP

example = "## Syntax\n\n`event.create(id).syncable(enabled)`\n\n" + HEADER + "\n" + SEP + "\n| `id` | `'example:test'` | Entry identifier. |\n| `enabled` | `true` | Enables synchronization. |\n"
class SyntaxTests(unittest.TestCase):
    def test_chain(self):
        self.assertEqual(audit(example), [1])

    def test_grouped(self):
        self.assertEqual(audit('#' + example + '\n### Example\n\n' + example), [1,1])

    def test_no_arguments(self):
        self.assertEqual(audit("## Syntax\n\n`event.cancel()`\n\nCancels the event."), [0])

    def test_property(self):
        self.assertEqual(audit("## Syntax\n\n`event.player` is the player."), [0])

    def test_bad_sections(self):
        for bad in [example.replace('Purpose', 'Description'), example.replace('`enabled`', '`id`'),
                    example.replace('Entry identifier.', ''), example.split('|')[0],
                    example.replace('syncable(enabled)', 'syncable()'), '## Syntax\n\n`event.cancel()`',
                    '## Syntax\n\n`example(x)` sets X.', '```javascript\nfoo()\n```']:
            with self.subTest(bad=bad), self.assertRaises(AssertionError):
                audit(bad)

    def test_broken_render(self):
        with self.assertRaises(AssertionError):
            rendered('<p>'+HEADER+'</p>',1)

if __name__ == '__main__':
    unittest.main()
