"""Basic JSON/content integrity checks, standard library only."""
from pathlib import Path
import json
import unicodedata

root = Path(__file__).resolve().parents[1]
def read(name):
    data = json.loads((root / 'content' / f'{name}.json').read_text(encoding='utf-8'))
    assert isinstance(data, list) and data, name
    return data

words = read('words')
assert all(len(x) == 4 and all(isinstance(v, str) and v for v in x) for x in words)
spanish = read('spanish')
assert len(spanish) == 500
assert len({x['id'] for x in spanish}) == len(spanish)
assert len({x['english'] for x in spanish}) >= 4
required_spanish_fields = ('id','level','spanish','english','example','translation')
assert all(set(required_spanish_fields) <= set(x) for x in spanish)
assert all(all(isinstance(x[k],str) and x[k].strip() for k in required_spanish_fields) for x in spanish)
assert all(x['level'] in ('A1','A2') for x in spanish)
def normalized_spanish(value):
    decomposed = unicodedata.normalize('NFKD', value.strip().casefold())
    return ''.join(ch for ch in decomposed if not unicodedata.combining(ch))
spanish_terms = [normalized_spanish(x['spanish']) for x in spanish]
assert len(set(spanish_terms)) == len(spanish_terms), 'Duplicate Spanish vocabulary terms'
assert all(x['id'] == f'es-{i:04d}' for i,x in enumerate(spanish, start=1)), 'Spanish IDs must be sequential'
wisdom = read('wisdom')
assert len(wisdom)%2==0 and all(x['tradition'] == ('Buddhist' if i%2==0 else 'Stoic') for i,x in enumerate(wisdom))
assert all(all(x[k] for k in ('quote','source','meaning','practice','url')) for x in wisdom)
assert len(read('mechanics'))==507
lessons = read('tech_talk_lessons')
assert len(lessons) == 40
assert len({x['id'] for x in lessons}) == len(lessons)
question_ids = set()
for lesson in lessons:
    assert lesson['title'] and lesson['subject'] and lesson['paragraphs']
    assert 2 <= len(lesson['questions']) <= 3
    for q in lesson['questions']:
        assert q['id'] not in question_ids
        question_ids.add(q['id'])
        assert q['prompt'] and q['explanation']
        assert len(set(q['choices'])) == len(q['choices']) >= 2
        assert isinstance(q['correct'],int) and 0 <= q['correct'] < len(q['choices'])
    if lesson['id'].startswith('tech-'):
        word_count = sum(len(p.split()) for p in lesson['paragraphs'])
        assert 100 <= word_count <= 150, f"{lesson['id']} has {word_count} words"
        assert lesson.get('references') and all(r.get('label') and r.get('url') for r in lesson['references'])
topics = read('tech_talk_topics')
assert len({t['id'] for t in topics}) == len(topics)
assert {t['id'] for t in topics if t['status']=='published'} == {l['id'] for l in lessons}
print(f'Validated {len(words)} words, {len(spanish)} Spanish terms, {len(wisdom)} wisdom readings, 507 movements, {len(lessons)} lessons, {len(question_ids)} Tech Talk questions and {len(topics)} topics.')
