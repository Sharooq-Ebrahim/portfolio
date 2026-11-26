"""Generate the portfolio resume from exported, centralized profile data.

Run: node scripts/export-resume-data.mjs && python scripts/create-resume.py
Requires reportlab. No network requests or inferred professional facts.
"""
import json
from pathlib import Path
from html import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'artifacts/resume-data.json').read_text(encoding='utf-8'))
profile = data['profile']
font_root = Path('C:/Windows/Fonts')
if (font_root / 'arial.ttf').exists():
    pdfmetrics.registerFont(TTFont('Resume', str(font_root / 'arial.ttf')))
    pdfmetrics.registerFont(TTFont('Resume-Bold', str(font_root / 'arialbd.ttf')))
    pdfmetrics.registerFontFamily('Resume', normal='Resume', bold='Resume-Bold')
    regular, bold = 'Resume', 'Resume-Bold'
else:
    regular, bold = 'Helvetica', 'Helvetica-Bold'

ink, muted, accent = colors.HexColor('#172421'), colors.HexColor('#48534F'), colors.HexColor('#30634A')
styles = {
    'name': ParagraphStyle('name', fontName=bold, fontSize=24, leading=28, textColor=ink),
    'role': ParagraphStyle('role', fontName=regular, fontSize=11, leading=16, textColor=accent),
    'meta': ParagraphStyle('meta', fontName=regular, fontSize=9, leading=14, textColor=muted),
    'body': ParagraphStyle('body', fontName=regular, fontSize=9.5, leading=13.2, textColor=ink, spaceAfter=4),
    'section': ParagraphStyle('section', fontName=bold, fontSize=10, leading=13, textColor=accent, spaceBefore=11, spaceAfter=7),
    'heading': ParagraphStyle('heading', fontName=bold, fontSize=10.3, leading=14, textColor=ink, spaceAfter=2),
    'bullet': ParagraphStyle('bullet', fontName=regular, fontSize=9.2, leading=12.6, textColor=ink, leftIndent=9, firstLineIndent=-8, spaceAfter=3),
}
def clean(text):
    return escape(text.replace('\u2014', '-').replace('\u2013', '-').replace('\u2019', "'").replace('\u2018', "'"))
def p(text, style='body'):
    return Paragraph(text, styles[style])
def section(text):
    return p(text.upper(), 'section')
def link(label, url):
    return f'<a href="{escape(url, quote=True)}" color="#30634A">{clean(label)}</a>'

story = [p(clean(profile['name']), 'name'), p(clean(profile['title']) + ' | Go, React &amp; TypeScript', 'role')]
story.append(p(clean(profile['location']) + ' | ' + link(profile['email'], 'mailto:' + profile['email']), 'meta'))
story.append(p(link('GitHub: Sharooq-Ebrahim', profile['github']) + ' | ' + link('LinkedIn: Sharooq N.E', profile['linkedin']), 'meta'))
story += [Spacer(1, 9), p('Full-Stack Software Engineer with 5 years of professional experience: 3 years in Go backend development and 2 years in React and TypeScript. Experienced in microservices, REST APIs, gRPC communication, provider integrations, and responsive web applications.')]
story.append(section('Technical expertise'))
for group in data['skillGroups']:
    story.append(p('<b>' + clean(group['name']) + ':</b> ' + clean(', '.join(group['skills'])), 'meta'))
story.append(section('Professional experience'))
for job in data['experiences']:
    block = [p(clean(job['company']), 'heading'), p(clean(job['role'] + ' - ' + job['discipline'] + ' | ' + job['period']), 'meta'), Spacer(1, 4)]
    block += [p('- ' + clean(item), 'bullet') for item in job['responsibilities']]
    block.append(Spacer(1, 7))
    story.append(KeepTogether(block))
story.append(section('Selected engineering projects'))
for project in data['projects']:
    title = link(project['name'], project['githubUrl']) + ' - ' + clean(project['subtitle'])
    block = [p(title, 'heading'), p(clean(project['description']), 'body'), p('<b>Stack:</b> ' + clean(', '.join(project['stack'])), 'meta'), Spacer(1, 7)]
    story.append(KeepTogether(block))
story.append(section('Education & certification'))
for credential in data['credentials']:
    title = credential['title'] + (' (B.Tech)' if credential['type'] == 'Education' else '')
    story.append(p('<b>' + clean(title) + '</b> | ' + clean(credential['date']), 'body'))
    story.append(p(clean(credential['detail']), 'meta'))

out = ROOT / 'public/Sharooq-NE-Resume.pdf'
doc = SimpleDocTemplate(str(out), pagesize=A4, rightMargin=38, leftMargin=38, topMargin=32, bottomMargin=30, title='Sharooq N.E - Full-Stack Software Engineer', author='Sharooq N.E')
doc.build(story)
print(out)
