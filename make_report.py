from datetime import datetime
from html import escape
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parent
DOCX_PATH = ROOT / "MindCare_Quiz_Project_Report.docx"


def p(text="", style=None):
    text = escape(text)
    style_xml = f'<w:pPr><w:pStyle w:val="{style}"/></w:pPr>' if style else ""
    return f"<w:p>{style_xml}<w:r><w:t xml:space=\"preserve\">{text}</w:t></w:r></w:p>"


def bullet(text):
    return p("• " + text)


def code_block(text):
    lines = text.splitlines()
    xml = []
    for line in lines:
        xml.append(
            '<w:p><w:pPr><w:pStyle w:val="Code"/></w:pPr>'
            f'<w:r><w:t xml:space="preserve">{escape(line)}</w:t></w:r></w:p>'
        )
    return "".join(xml)


def table(rows):
    xml = [
        '<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>'
        '<w:tblBorders>'
        '<w:top w:val="single" w:sz="6" w:space="0" w:color="9AA7A1"/>'
        '<w:left w:val="single" w:sz="6" w:space="0" w:color="9AA7A1"/>'
        '<w:bottom w:val="single" w:sz="6" w:space="0" w:color="9AA7A1"/>'
        '<w:right w:val="single" w:sz="6" w:space="0" w:color="9AA7A1"/>'
        '<w:insideH w:val="single" w:sz="6" w:space="0" w:color="9AA7A1"/>'
        '<w:insideV w:val="single" w:sz="6" w:space="0" w:color="9AA7A1"/>'
        '</w:tblBorders></w:tblPr>'
    ]
    for row in rows:
        xml.append("<w:tr>")
        for cell in row:
            xml.append(
                '<w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/></w:tcPr>'
                f"{p(str(cell))}</w:tc>"
            )
        xml.append("</w:tr>")
    xml.append("</w:tbl>")
    return "".join(xml)


lessons = [
    ("Mental Health Awareness", "Mental health includes thoughts, emotions, relationships, stress response, decision-making, and daily functioning.", "Mental health matters every day, just like physical health."),
    ("Stress Basics", "Stress is the body's response to pressure, change, or challenge.", "Make a simple study plan and take a breathing break."),
    ("Anxiety Signals", "Anxiety can show up through thoughts, body sensations, and avoidance.", "Racing thoughts and repeated worry."),
    ("Mood and Emotions", "Emotions are information, and moods can change throughout life.", "Talk to a trusted person or mental health professional."),
    ("Healthy Coping Skills", "Coping skills are actions people use to handle difficult moments.", "Write thoughts in a journal."),
    ("Sleep and Recovery", "Sleep helps the brain reset, organize memories, and regulate mood.", "Keep a regular bedtime and wake time."),
    ("Social Support", "Trusted people can help reduce isolation and make problems feel more manageable.", "All of the above."),
    ("Mindfulness and Breathing", "Mindfulness means paying attention to the present moment with less judgment.", "To calm the body."),
    ("Self-Talk and Thinking", "The way people talk to themselves can affect mood, confidence, and stress.", "Use balanced and kind self-talk."),
    ("When to Seek Help", "Support is important when emotions interfere with life, relationships, routines, or safety.", "When feelings affect daily life or safety."),
    ("Mental Health Myths", "Myths and stigma can stop people from getting help.", "Asking for help is strength, not weakness."),
    ("Digital Balance", "Technology can connect people, but too much screen time can affect rest and mood.", "Set healthy screen and notification boundaries."),
]


sections = []
sections.append(p("MindCare Quiz Project Report", "Title"))
sections.append(p("Student name: ______________________________"))
sections.append(p("Class number: ______________________________"))
sections.append(p("Semester: ______________________________"))
sections.append(p("Year: 2026"))
sections.append(p("Project title: MindCare Quiz: Mental Health Awareness Website"))
sections.append(p("Faculty name: Dr. Amer"))

sections.append(p("Title", "Heading1"))
sections.append(p("MindCare Quiz is an interactive website about mental health awareness. The project teaches users about stress, anxiety, mood, sleep, self-care, social support, mindfulness, self-talk, digital balance, mental health myths, and when to seek help. The website includes 12 detailed learning cards and a larger bank of 30 scenario questions. Each playthrough randomly gives the user 10 questions with supportive feedback."))

sections.append(p("Summary", "Heading1"))
sections.append(p("This project is a responsive educational website that helps users learn mental health awareness in a friendly way. The user starts on a home page, reads detailed card-style lessons, completes 10 randomly selected questions from a 30-question bank, receives instant feedback, tracks progress, and finishes with a score and wellness badge. The system does not diagnose users. It is designed only for learning and awareness."))

sections.append(p("Design Goals", "Heading1"))
for item in [
    "Create a calm and welcoming interface.",
    "Teach mental health awareness using detailed card-style lessons and varied scenarios.",
    "Use kind feedback so incorrect answers do not feel discouraging.",
    "Make navigation clear through buttons, lesson cards, and progress tracking.",
    "Use readable text, strong contrast, and responsive layout for accessibility.",
    "Avoid collecting private mental health data from users.",
    "Provide a final score and badge to make the quiz feel rewarding.",
    "Include a safety note explaining that the site is educational and not medical advice.",
]:
    sections.append(bullet(item))

sections.append(p("Main Tasks", "Heading1"))
sections.append(p("User needs: Users need an easy way to learn about mental health topics, answer quiz questions, receive non-judgmental feedback, and understand healthy support options."))
sections.append(p("User requirements: The website should be easy to open, simple to navigate, readable on desktop and mobile, emotionally supportive, and interactive."))
for item in [
    "Display a home page with project title and start button.",
    "Show 12 detailed lesson cards so users can preview the content.",
    "Randomly select 10 questions from a larger 30-question bank each time the quiz starts.",
    "Display one topic, scenario, and question at a time.",
    "Allow users to select one answer from multiple choices.",
    "Show supportive feedback after each answer.",
    "Track score and quiz progress.",
    "Show a final result page with badge and score.",
    "Allow users to restart the quiz.",
]:
    sections.append(bullet(item))

sections.append(p("Models", "Heading1"))
sections.append(p("Conceptual model:"))
sections.append(p("Home Page → Detailed Lesson Cards → Random Question Selection → Quiz Question → Answer Selection → Feedback → Next Question → Final Results → Restart or Review Tips"))
sections.append(p("Main objects in the system:"))
for item in ["User", "Learning card", "Question bank", "Random 10-question set", "Scenario", "Question", "Answer choices", "Feedback", "Score", "Progress bar", "Result badge"]:
    sections.append(bullet(item))

sections.append(p("Design", "Heading1"))
sections.append(p("Design idea: The website is designed as a gentle learning journey. The visual style uses soft green, teal, gold, coral, white, and violet accents. The layout avoids clutter and keeps each lesson focused on one idea at a time."))
sections.append(p("Design considerations: Since mental health is a sensitive topic, the website avoids harsh wording such as 'wrong' or 'failed.' Instead, it uses messages such as 'Helpful review' and explains the healthier answer. The website includes a note that it is for education only and does not provide diagnosis."))
sections.append(p("Programming design issues: The main programming challenge is managing quiz state: randomly selected questions, current question, selected answer, score, disabled buttons after an answer, progress bar, and final result display. This is handled with JavaScript arrays, variables, and functions."))
sections.append(p("Interface design issues: The interface must be attractive without becoming distracting. It must work on small screens, keep buttons large enough to click, and use readable colors. The feedback must feel supportive because the topic involves emotions and well-being."))

sections.append(p("Tools", "Heading1"))
for item in [
    "HTML for website structure.",
    "CSS for visual design, responsive layout, and animations.",
    "JavaScript for quiz logic, feedback, score, progress, and results.",
    "Visual Studio Code or any text editor for editing code.",
    "Web browser for testing.",
    "Microsoft Word document format for the report.",
]:
    sections.append(bullet(item))

sections.append(p("Implementation Decisions", "Heading1"))
for item in [
    "The project is a static website, so it can run by opening index.html directly in a browser.",
    "The learning cards are stored in a JavaScript array. Each card contains title, icon number, summary, detailed explanation, and key points.",
    "The quiz questions are stored in a separate JavaScript question bank with 30 scenarios.",
    "The shuffle function randomizes the question bank, and each attempt uses 10 questions.",
    "The renderQuestion function displays the current random question on the page.",
    "The chooseAnswer function checks the selected answer, updates the score, disables answer buttons, and displays feedback.",
    "The progress bar width is calculated from the current random question number divided by 10.",
    "The showResults function hides the quiz and displays the final score, message, and badge.",
    "No database is used because the assignment does not require storing user data. This also protects user privacy.",
    "The restart button creates a fresh random question set and resets the score so users can play again.",
]:
    sections.append(bullet(item))

sections.append(p("Learning Card and Answer Key Summary", "Heading1"))
answer_rows = [["#", "Learning Card", "Lesson Focus", "Sample Correct Answer"]]
for index, lesson in enumerate(lessons, 1):
    answer_rows.append([index, lesson[0], lesson[1], lesson[2]])
sections.append(table(answer_rows))

sections.append(p("User Manual", "Heading1"))
manual_steps = [
    "Open the project folder named Mental Health Recommandation.",
    "Double-click index.html to open the website in a browser.",
    "Read the home page introduction and safety note.",
    "Click Start Learning to jump to the quiz.",
    "Read the detailed learning cards to understand the mental health awareness topics.",
    "Go to the quiz section and read the current random topic, scenario, and question.",
    "Choose one answer from the answer buttons.",
    "Read the feedback message. If the answer was not correct, the website gently shows the healthier answer.",
    "Click Next Question to continue.",
    "Repeat the process until all 10 random questions are complete.",
    "View the final score and badge on the results page.",
    "Click Play Again or Restart to retake the quiz.",
]
for i, step in enumerate(manual_steps, 1):
    sections.append(p(f"{i}. {step}"))
sections.append(p("Picture placeholders for final submission: Add screenshots of the home page, lesson page before answering, feedback after answering, and final results page."))

sections.append(p("Quantitative Evaluation Form", "Heading1"))
sections.append(p("Directions: Ask each participant to rate each statement from 1 to 5, where 1 = Strongly Disagree and 5 = Strongly Agree."))
sections.append(table([
    ["Question", "1", "2", "3", "4", "5"],
    ["The website was easy to navigate.", "", "", "", "", ""],
    ["The quiz questions were clear.", "", "", "", "", ""],
    ["The feedback was supportive and respectful.", "", "", "", "", ""],
    ["The design was attractive and readable.", "", "", "", "", ""],
    ["I learned something useful about mental health awareness.", "", "", "", "", ""],
]))

sections.append(p("Qualitative Evaluation Form", "Heading1"))
for q in [
    "What did you like most about the website?",
    "What part of the website was confusing or difficult?",
    "Which lesson was most helpful and why?",
    "How could the website be improved?",
    "Did the feedback feel supportive? Why or why not?",
]:
    sections.append(p(q))
    sections.append(p("Answer: ________________________________________________________________"))

sections.append(p("Issues", "Heading1"))
for item in [
    "Practical issue: The project must run on different screen sizes. The solution uses responsive CSS media queries.",
    "Practical issue: Users may misunderstand mental health content. The solution uses short explanations and clear wording.",
    "Ethical issue: The website should not diagnose mental health conditions. The solution includes an educational safety note.",
    "Ethical issue: Mental health privacy is important. The website does not collect names, symptoms, or personal data.",
    "Ethical issue: Feedback should not shame users. The solution uses supportive and empathetic feedback.",
]:
    sections.append(bullet(item))

sections.append(p("Testing", "Heading1"))
sections.append(p("Initial self-testing checklist:"))
for item in [
    "Opened index.html in a browser.",
    "Clicked Start Learning.",
    "Answered all 10 randomly selected quiz questions.",
    "Checked that feedback appeared after each answer.",
    "Checked that the score updated correctly.",
    "Checked that the progress bar moved after each lesson.",
    "Checked that the final results page appeared.",
    "Clicked Play Again and confirmed the quiz restarted.",
    "Resized the browser window to check mobile responsiveness.",
]:
    sections.append(bullet(item))
sections.append(p("Database note: This website does not use a database or save user data. Therefore, no database screenshot is required."))
sections.append(p("Picture placeholders for final submission: Add before and after screenshots from your own test run."))

sections.append(p("Subject Testing", "Heading1"))
sections.append(p("Important: This section must be completed with real testers. Do not invent responses. Ask 4 subjects to use the website and complete both evaluation forms. Insert pictures or scans of the 8 completed forms here."))
for subject in range(1, 5):
    sections.append(p(f"Subject {subject}: Insert completed quantitative form and qualitative form."))

sections.append(p("Present Data", "Heading1"))
sections.append(p("Quantitative data table template:"))
sections.append(table([
    ["Question", "Subject 1", "Subject 2", "Subject 3", "Subject 4"],
    ["The website was easy to navigate.", "", "", "", ""],
    ["The quiz questions were clear.", "", "", "", ""],
    ["The feedback was supportive and respectful.", "", "", "", ""],
    ["The design was attractive and readable.", "", "", "", ""],
    ["I learned something useful about mental health awareness.", "", "", "", ""],
]))
sections.append(p("Qualitative data template: For each question, list the four subject answers under the question and look for common patterns."))

sections.append(p("Evaluate/Analyze/Interpret the Data", "Heading1"))
sections.append(p("Quantitative analysis plan: Enter the 4 subject scores for each question into Excel, create a bar chart or column chart, label the graph, and explain which areas scored highest and lowest."))
sections.append(p("Qualitative analysis plan: Code similar answers into patterns such as easy navigation, supportive feedback, useful lessons, confusing wording, or design improvement. Then explain what the patterns show about the website experience."))
sections.append(p("Example interpretation sentence: If most users rate the feedback highly, this suggests the empathetic feedback design helped users feel supported while learning."))

sections.append(p("Conclusion", "Heading1"))
sections.append(p("This project involved designing, implementing, and preparing to evaluate an interactive mental health awareness website. During design, the main goal was to create a calm and supportive experience. During implementation, HTML created the structure, CSS created the visual design, and JavaScript handled quiz interaction. During evaluation, users will test whether the site is clear, supportive, attractive, and useful. A key challenge was presenting mental health information carefully without making the website feel like a medical tool."))

sections.append(p("Code", "Heading1"))
for filename in ["index.html", "styles.css", "app.js"]:
    path = ROOT / filename
    sections.append(p(filename, "Heading2"))
    sections.append(code_block(path.read_text(encoding="utf-8")))


document_xml = f'''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    {''.join(sections)}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>
'''

styles_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:rPr><w:sz w:val="22"/><w:szCs w:val="22"/><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/></w:rPr>
    <w:pPr><w:spacing w:after="160"/></w:pPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Title">
    <w:name w:val="Title"/>
    <w:rPr><w:b/><w:sz w:val="36"/><w:szCs w:val="36"/><w:color w:val="147D78"/></w:rPr>
    <w:pPr><w:spacing w:after="240"/></w:pPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:next w:val="Normal"/>
    <w:rPr><w:b/><w:sz w:val="30"/><w:szCs w:val="30"/><w:color w:val="0F5F5B"/></w:rPr>
    <w:pPr><w:spacing w:before="280" w:after="160"/></w:pPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:basedOn w:val="Normal"/>
    <w:next w:val="Normal"/>
    <w:rPr><w:b/><w:sz w:val="25"/><w:szCs w:val="25"/><w:color w:val="18212F"/></w:rPr>
    <w:pPr><w:spacing w:before="180" w:after="120"/></w:pPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Code">
    <w:name w:val="Code"/>
    <w:basedOn w:val="Normal"/>
    <w:rPr><w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/><w:sz w:val="16"/><w:szCs w:val="16"/></w:rPr>
    <w:pPr><w:spacing w:after="0"/></w:pPr>
  </w:style>
</w:styles>
'''

content_types = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>
'''

rels = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>
'''

document_rels = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>
'''

now = datetime.utcnow().replace(microsecond=0).isoformat() + "Z"
core_xml = f'''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>MindCare Quiz Project Report</dc:title>
  <dc:creator>Student</dc:creator>
  <cp:lastModifiedBy>Codex</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">{now}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">{now}</dcterms:modified>
</cp:coreProperties>
'''

app_xml = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Codex</Application>
</Properties>
'''

with ZipFile(DOCX_PATH, "w", ZIP_DEFLATED) as docx:
    docx.writestr("[Content_Types].xml", content_types)
    docx.writestr("_rels/.rels", rels)
    docx.writestr("word/_rels/document.xml.rels", document_rels)
    docx.writestr("word/document.xml", document_xml)
    docx.writestr("word/styles.xml", styles_xml)
    docx.writestr("docProps/core.xml", core_xml)
    docx.writestr("docProps/app.xml", app_xml)

print(DOCX_PATH)
