/**
 * Learnova: create a Google Form and import 20 previously collected interviews.
 * Paste this ENTIRE file into Code.gs at https://script.google.com/.
 * Run createLearnovaFormAndImportResponses() and authorize Forms and Sheets.
 * No API keys, external libraries, triggers, or advanced services are needed.
 *
 * Exactly 15 Paragraph questions. One submitted Form response per participant.
 * Participant IDs are kept in the spreadsheet's "Import register" tab, so no
 * extra participant question is added to the requested questionnaire.
 * Google records submission/import time, not the original interview time.
 * Re-run in the SAME Apps Script project to resume without duplicate imports.
 * Do not clear Script Properties or delete/edit imported answers while resuming.
 */

const LEARNOVA_TITLE = 'Learnova Mobile Prototype — User Experience Feedback';
const LEARNOVA_DESCRIPTION = 'Explore the Learnova prototype and attempt each task below. Describe what you tried, what happened, and anything that made the task difficult. If you cannot complete a task, explain where you stopped.';

const LEARNOVA_QUESTIONS = [
  'You are visiting Learnova for the first time and want to create an account. How would you begin, and what happened when you tried?',
  'You want to change the name displayed on your learner profile. Open Edit profile and describe how you would make this change.',
  'Search results are currently showing Python courses. You now want to search for a different topic. Describe how you would change your search.',
  'You want to understand which accessibility features Learnova provides. Open the Accessibility statement and explain what information you could find.',
  'You are returning to Learnova to continue your Python course. From Home, how would you resume your current lesson, and how easy was this?',
  'You already have a Learnova account. Starting from the welcome screen, describe how you would sign in.',
  'You have changed your profile headline or About you information. How would you save your changes, and what feedback did you receive?',
  'You have found Python for Beginners in the search results and want to read its course details. What happened when you tried to open it?',
  'You have encountered an accessibility problem and want to report it to Learnova. From the Accessibility statement, describe how you would send your report.',
  'Before continuing your Python course, you want to check how much of it you have completed. What progress information could you find on Home?',
  'You want to explore available courses before deciding whether to create an account. Starting from the welcome screen, how would you do this?',
  'You have finished reading the Accessibility statement and want to return to the welcome screen. Describe the steps you tried and the outcome.',
  'You want to control whether other learners can see your profile. Open Edit profile and describe how you would change this preference.',
  'You want to remove your current Python search and start again. Describe how you would clear it and whether you could complete the task.',
  'While on Home, you decide to search for a new course. Where would you begin, and what made the search option easy or difficult to find?'
];

// Answers remain in Q1-Q15 order. These are the supplied interview transcripts.
const LEARNOVA_PARTICIPANTS = [
  {id: 'P01', answers: [
    'I looked for a Create account button but could not find one.',
    'I could edit my headline, but there was no place to change my name.',
    'I looked above the results for a search box. I could not enter another topic.',
    'I found a heading about reporting barriers, but little information about available accessibility features.',
    'I could see my Python course, but I was unsure how to resume the lesson.',
    'I could not find a login option on the welcome screen.',
    'I pressed Save changes and saw no confirmation.',
    'The Python course card did not open when I selected it.',
    'I found reporting guidance but could not find a reporting link.',
    'I could not see a progress percentage for Python.',
    'I could not find an option to browse courses from the welcome screen.',
    'I could not find a back control on the Accessibility statement.',
    'I could not find a setting for profile visibility.',
    'I could not find a clear-search option.',
    'I expected a search icon at the top of Home. I used Browse all courses instead.'
  ]},
  {id: 'P02', answers: [
    'I checked the welcome screen twice but could not start registration.',
    'The profile page had Headline and About you fields. I could not change my name.',
    'I tried selecting the results heading, but it did not let me type.',
    'I expected details about captions and text size. I could not find them.',
    'I selected the Python course link, but a direct resume option would have been easier.',
    'I looked near the bottom for Log in and could not find it.',
    'The Save button gave me no visible response, so I was unsure whether anything was saved.',
    'Selecting the result did not take me to course details.',
    'I could read the reporting sentence but could not submit a report from there.',
    'I could see the lesson name, but I could not tell my completion percentage.',
    'I wanted to browse first, but there was no clear route.',
    'I looked at both the top and bottom for a return option.',
    'There was no visibility switch on Edit profile.',
    'I tried to remove the search query but could not find a control.',
    'Browse all courses was the clearest route I could find.'
  ]},
  {id: 'P03', answers: [
    'I could not identify where to create an account.',
    'I checked both visible fields and found neither was for my name.',
    'I would go back to the search screen because I could not edit the query here.',
    'The statement did not explain which learning accessibility features were available.',
    'I used View Python course because I could not see Continue.',
    'I expected Log in beside the account registration option, but I found neither.',
    'I pressed Save changes once and waited. Nothing confirmed the action.',
    'I tried the course title and the surrounding card. Neither opened the details.',
    'I could not find a form or link for reporting a barrier.',
    'My learning progress was unclear from Home.',
    'I could not browse without first finding another way into the app.',
    'I could not find a route back to Welcome.',
    'I looked below About you for a privacy control but did not find one.',
    'I could go back, but there was no direct way to clear the results.',
    'I used Browse all courses and would search from there.'
  ]},
  {id: 'P04', answers: [
    'The welcome screen explained the app, but I could not find the next step for registration.',
    'I could not locate a Name field.',
    'There was no visible input for a new search.',
    'I found policy tabs, but the accessibility feature explanation was missing.',
    'I recognised the current course, but the action to continue was unclear.',
    'I could not sign in from the welcome screen.',
    'The Save button appeared usable, but selecting it produced no feedback.',
    'The result looked selectable, so its lack of response was confusing.',
    'I expected a Report button beneath the reporting text.',
    'I could not tell whether I was near the beginning or end of the Python course.',
    'I looked for a guest option but could not find one.',
    'I tried the header area, but there was no back arrow.',
    'I could not choose whether my profile was public.',
    'I could not find Clear search.',
    'I opened the course catalogue because Home had no obvious search shortcut.'
  ]},
  {id: 'P05', answers: [
    'I could not start creating an account from this screen.',
    'I could update other profile details but could not find my name.',
    'I tried to find the existing query in an editable field. It was only shown in the heading.',
    'I wanted to check caption support, but the page did not provide that information.',
    'I used the course details link to work out how to continue.',
    'I looked for an existing-user link and could not find it.',
    'I was unsure whether Save changes had worked because nothing changed visibly.',
    'Tapping the card did not open anything.',
    'I could not find a contact or report action on the statement.',
    'The current lesson was visible, but course progress was missing.',
    'There was no clear way to explore courses as a guest.',
    'I could not return directly to the welcome screen.',
    'I could not find the profile visibility preference.',
    'I could not remove the current query from the results screen.',
    'I would use the Courses tab and look for search there.'
  ]},
  {id: 'P06', answers: [
    'I looked for a large registration button and could not find one.',
    'The name-change task could not be completed with the fields shown.',
    'I used Back because the results screen had no search field.',
    'The page mainly showed reporting guidance. I wanted more information about accessibility options.',
    'View Python course helped me find the course, but I expected a Continue button.',
    'There was no login action visible.',
    'Save changes did not provide a success message or return me to my profile.',
    'The course card remained on the same screen after selection.',
    'I could not see where to enter or send a barrier report.',
    'I could not find a completion indicator for the current Python course.',
    'I could not find a guest browsing link.',
    'I looked for a return button below the statement but could not find one.',
    'The visibility setting was absent from the page.',
    'I would have to go back and begin another search.',
    'I noticed Browse all courses and used that route.'
  ]},
  {id: 'P07', answers: [
    'I tried the welcome content, but I could not locate registration.',
    'I searched the profile form for Name and found only Headline and About you.',
    'Changing the search was difficult because the current query was not editable.',
    'I could not confirm whether larger text or transcripts were supported.',
    'I saw the Python lesson summary but no direct way to resume it.',
    'I could not find where an existing learner should log in.',
    'I pressed Save changes again because the first press had no visible effect.',
    'I selected the course title and nothing opened.',
    'The reporting instruction did not lead to a reporting form.',
    'I could not see how much of the course I had completed.',
    'I expected a Browse as guest option on this screen.',
    'I could switch policy tabs, but I could not find Welcome.',
    'I could not find any control for hiding my profile from other learners.',
    'There was no visible reset or clear control.',
    'I looked near the app title first, then used the Courses tab.'
  ]},
  {id: 'P08', answers: [
    'The next step was unclear because I could not find Create account.',
    'I could not change my displayed name.',
    'I went back to try entering another topic.',
    'I found general reporting text but no explanation of the learning access features.',
    'I used View Python course, which added a step to resuming.',
    'I could not locate Log in.',
    'I could not tell whether my edits had been accepted.',
    'Selecting the Python result did not open course details.',
    'I could not find a clickable reporting option.',
    'I could see the lesson title but no progress bar.',
    'I could not enter the catalogue from the welcome screen.',
    'I did not find a back arrow or a return button.',
    'There was no profile visibility preference to change.',
    'I could not clear the search from this page.',
    'Browse all courses was available, but a search shortcut would have been easier to find.'
  ]},
  {id: 'P09', answers: [
    'I expected registration below the welcome message, but it was missing.',
    'I looked at the editable fields and could not find my name.',
    'I could not enter a replacement query on the results screen.',
    'The page did not answer my question about available accessibility support.',
    'I was unsure whether the Python card itself would resume the lesson.',
    'I could not sign in from the entry screen.',
    'The button gave no indication that saving had finished.',
    'The result card looked interactive but did not respond.',
    'I could read how to describe a barrier, but could not find a way to report it.',
    'The completion percentage was not visible.',
    'I could not find a route for browsing before registration.',
    'I had difficulty leaving the statement for the welcome screen.',
    'I could not choose who could see my profile.',
    'I looked around the query heading for a clear icon and found none.',
    'I used the Courses tab to continue looking for search.'
  ]},
  {id: 'P10', answers: [
    'I could not find an account creation control.',
    'The Name field was missing, so I could not complete the task.',
    'Back was the only clear way to return to searching.',
    'I could not find details about captions, transcripts, or display preferences.',
    'I found the course details link, but no direct Continue action.',
    'The welcome screen had no visible sign-in route.',
    'I pressed Save and remained unsure whether my profile had changed.',
    'The result did not open after I selected it.',
    'There was no reporting button beneath the barrier guidance.',
    'I could not check the Python completion level.',
    'I wanted to explore first, but guest browsing was unavailable from this screen.',
    'I could not locate a return-to-welcome action.',
    'I did not find a profile visibility control.',
    'I could not find a way to clear the Python query.',
    'I opened Browse all courses to look for a search function.'
  ]},
  {id: 'P11', answers: [
    'I checked the centre and bottom of the welcome screen for registration.',
    'I found two fields, but neither allowed me to change my name.',
    'I could not change topics without leaving the results screen.',
    'The page was missing the accessibility information I expected to read.',
    'I could identify the course but could not immediately identify how to continue.',
    'I did not see an option for returning users.',
    'I received no confirmation after selecting Save changes.',
    'I tried tapping the course card more than once, but it stayed on the results page.',
    'I could not find a link to submit my accessibility problem.',
    'The page did not show my Python progress.',
    'I did not find a guest entry option.',
    'I could not navigate directly back to Welcome.',
    'I looked for a privacy switch and could not find it.',
    'I could not clear the search with a visible control.',
    'I used Courses because I could not see search on Home.'
  ]},
  {id: 'P12', answers: [
    'The screen introduced Learnova, but I could not begin registration.',
    'Editing my name was not possible with the visible form.',
    'I went back because there was no editable search box.',
    'I found the policy tabs and barrier section, but little about accessibility features.',
    'I used View Python course to continue the task.',
    'I could not find Log in on the welcome screen.',
    'There was no visible result from pressing Save changes.',
    'I selected Python for Beginners, but its details did not appear.',
    'I could not see where a barrier report should be sent.',
    'I could not find either a percentage or progress bar for Python.',
    'I could not browse the catalogue as a guest from the entry screen.',
    'I looked for a Back to Welcome button and could not find it.',
    'I could not change my profile’s visibility.',
    'I would need to return to search and try again.',
    'Browse all courses provided a possible route, although search was not immediately visible.'
  ]},
  {id: 'P13', answers: [
    'I could not identify a button to create my account.',
    'The form let me view other details, but the Name input was absent.',
    'The query was shown as a heading rather than an input.',
    'I could not establish what support was available for accessible learning.',
    'I expected Continue inside the current-course card.',
    'I could not find a sign-in link for my existing account.',
    'I pressed Save changes and did not receive a success message.',
    'The course result did not respond to selection.',
    'The page mentioned reporting but did not provide an action to do it.',
    'I could not determine the current course completion percentage.',
    'I looked for Browse courses as a guest and did not find it.',
    'There was no clear route back to the welcome screen.',
    'I could not find the option to make my profile private.',
    'I could not remove the query using the results screen.',
    'I searched the header first, then went to the catalogue.'
  ]},
  {id: 'P14', answers: [
    'I looked for a registration button below the introduction and could not find one.',
    'I could not locate the field needed for changing my name.',
    'I selected Back to return to the search entry screen.',
    'I found reporting information, but the available accessibility features were unclear.',
    'Opening Python course details seemed to be the available route.',
    'The login option was difficult to find because it was not visible.',
    'Save changes gave no feedback that I could recognise.',
    'I selected the course title and the card background without opening the course.',
    'I could not locate a report link or form.',
    'I could not see how much of Python I had completed.',
    'I could not begin browsing without an account from this screen.',
    'I tried the top of the page, but no back control was available.',
    'I did not find a setting for showing my profile to other learners.',
    'There was no Clear search action.',
    'I used Browse all courses and would continue searching there.'
  ]},
  {id: 'P15', answers: [
    'I could not start registration from the welcome page.',
    'I found Headline and About you, but no Name field.',
    'I could not replace Python with another topic on this page.',
    'I wanted to check transcript support and could not find an explanation.',
    'I could see the lesson summary, but the next action was unclear.',
    'I could not find where to log in.',
    'I was unsure whether my profile edits had been saved.',
    'Tapping the Python result had no visible effect.',
    'I could not report the barrier through this statement page.',
    'The course progress information was missing.',
    'I could not find guest browsing.',
    'I could not find a return-to-welcome button at the bottom.',
    'I could not find any profile visibility option.',
    'I could not clear the current results directly.',
    'I went to the Courses tab because I could not find a search shortcut.'
  ]},
  {id: 'P16', answers: [
    'The welcome page did not give me a clear way to create an account.',
    'I could not complete the name-change task.',
    'I used Back to look for the search input.',
    'I could read the barrier guidance, but I could not learn much about accessibility support.',
    'I selected View Python course. I would have preferred a direct resume control.',
    'I expected a login link near the account option, but neither was visible.',
    'I pressed Save changes and waited without receiving confirmation.',
    'Course details did not open from the result.',
    'I found no visible reporting action.',
    'I could not identify my progress in the current Python course.',
    'I could not see how to browse courses before joining.',
    'I could not return to Welcome using a visible page control.',
    'I looked around the bottom of Edit profile for a visibility setting.',
    'I could not find a control to reset the search.',
    'Browse all courses was the route I used.'
  ]},
  {id: 'P17', answers: [
    'I searched the welcome screen for a sign-up button and could not find one.',
    'There was no input for my displayed name.',
    'I could not edit the search term from the results.',
    'The page did not explain which accessibility features I could use.',
    'I recognised the current course, but I could not find Continue.',
    'I could not sign in to my existing account from this screen.',
    'Save changes looked active, but I could not see any response.',
    'Selecting Python for Beginners did not take me anywhere.',
    'I expected a link under Reporting a barrier, but I could not find one.',
    'The Python course had no visible completion indicator.',
    'I could not find a guest route into the course catalogue.',
    'I could switch between policies, but I could not return to Welcome.',
    'I could not change whether other learners could see my profile.',
    'I tried to find Clear search beside the results heading.',
    'I used the bottom Courses tab to look for search.'
  ]},
  {id: 'P18', answers: [
    'I could read the introduction, but there was no visible registration action.',
    'I checked the profile form and could not change my name.',
    'I went back because I could not type a new query here.',
    'I found reporting text but could not find a list of accessibility options.',
    'The course details link was available, but resuming was not straightforward.',
    'There was no obvious sign-in option.',
    'I received no saved confirmation after pressing the button.',
    'The course card did not open.',
    'I could not find where to write or submit a barrier report.',
    'I could see which lesson was current, but not my course progress.',
    'I could not locate Browse as guest.',
    'I could not find a direct way to return to the welcome page.',
    'The profile visibility control was missing.',
    'I could not remove the Python search through a visible action.',
    'I used Browse all courses after checking the header.'
  ]},
  {id: 'P19', answers: [
    'I could not find the first step for account registration.',
    'The visible fields did not include my name.',
    'I would need to return to the previous screen to change the topic.',
    'I could not confirm whether Learnova offered captions or larger text from this page.',
    'I opened View Python course because the direct resume button was absent.',
    'I looked for Log in but could not find it.',
    'I could not tell whether Save changes had done anything.',
    'The result stayed on screen after selection.',
    'Reporting guidance was visible, but there was no report control.',
    'I could not see a progress percentage for Python.',
    'There was no clear guest browsing path.',
    'I searched for a back arrow and a return button, but found neither.',
    'I could not set my profile visibility.',
    'I could not find a clear or reset search action.',
    'I would go through the course catalogue to find search.'
  ]},
  {id: 'P20', answers: [
    'I could not begin creating an account from the welcome screen.',
    'I could edit a headline and description, but I could not change my name.',
    'The results page did not provide an input for another topic.',
    'The page explained that barriers could be reported, but accessibility features were not described.',
    'I found the current course card, but the next step for continuing was unclear.',
    'I could not locate the login option.',
    'Save changes did not show a confirmation or an updated profile.',
    'Selecting the Python course produced no visible navigation.',
    'I could not find a reporting link beneath the guidance.',
    'I could not check the current course completion level.',
    'I looked for an option to explore courses first and could not find it.',
    'I could not return directly to Welcome.',
    'I could not find a preference for hiding or showing my profile.',
    'I could not clear the current search on the results screen.',
    'I used Browse all courses because there was no visible Home search shortcut.'
  ]}
];

/** Select this function in the editor and click Run. */
function createLearnovaFormAndImportResponses() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    validateLearnovaData_();
    const props = PropertiesService.getScriptProperties();
    let form;
    const savedFormId = props.getProperty('LEARNOVA_FORM_ID');
    if (savedFormId) {
      // If deleted or inaccessible, stop; do not silently create another form.
      form = FormApp.openById(savedFormId);
    } else {
      form = FormApp.create(LEARNOVA_TITLE, true);
      props.setProperty('LEARNOVA_FORM_ID', form.getId());
    }
    Logger.log('FORM EDIT LINK: ' + form.getEditUrl());

    form.setDescription(LEARNOVA_DESCRIPTION);
    form.setCollectEmail(false);
    form.setLimitOneResponsePerUser(false);
    form.setShuffleQuestions(false);
    form.setPublishingSummary(false);
    form.setConfirmationMessage('Thank you for your Learnova user experience feedback.');

    // Continue a partially completed setup, without adding the same items twice.
    const existingItems = form.getItems();
    if (existingItems.length > LEARNOVA_QUESTIONS.length) {
      throw new Error('This form has extra items. Restore the original 15-question structure before resuming.');
    }
    const items = LEARNOVA_QUESTIONS.map(function(question, index) {
      const expectedTitle = (index + 1) + '. ' + question;
      let item;
      if (index < existingItems.length) {
        const existing = existingItems[index];
        if (existing.getType() !== FormApp.ItemType.PARAGRAPH_TEXT) {
          throw new Error('Question ' + (index + 1) + ' is no longer a Paragraph item.');
        }
        item = existing.asParagraphTextItem();
        if (item.getTitle() && item.getTitle() !== expectedTitle) {
          throw new Error('Question ' + (index + 1) + ' was changed. Restore its original title before resuming.');
        }
      } else {
        item = form.addParagraphTextItem();
      }
      return item.setTitle(expectedTitle).setRequired(true);
    });

    let spreadsheet;
    const savedSheetId = props.getProperty('LEARNOVA_SPREADSHEET_ID');
    if (savedSheetId) {
      spreadsheet = SpreadsheetApp.openById(savedSheetId);
    } else {
      spreadsheet = SpreadsheetApp.create('Learnova UX Feedback — Responses and Import Register');
      props.setProperty('LEARNOVA_SPREADSHEET_ID', spreadsheet.getId());
    }
    if (form.getDestinationId() !== spreadsheet.getId()) {
      form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());
    }
    Logger.log('SPREADSHEET LINK: ' + spreadsheet.getUrl());

    if (form.supportsAdvancedResponderPermissions() && !form.isPublished()) {
      form.setPublished(true);
    }
    form.setAcceptingResponses(true);

    // Check the actual Form response store, not just a local progress counter.
    // This also handles an interruption immediately after a successful submit().
    const byAnswers = new Map();
    form.getResponses().forEach(function(response) {
      const key = learnovaResponseKey_(response, items);
      if (!byAnswers.has(key)) byAnswers.set(key, response);
    });
    let added = 0;
    let reused = 0;
    const registerRows = [];

    LEARNOVA_PARTICIPANTS.forEach(function(participant) {
      const key = JSON.stringify(participant.answers);
      let response = byAnswers.get(key);
      if (response) {
        reused++;
        Logger.log(participant.id + ': already present; skipped.');
      } else {
        const draft = form.createResponse();
        items.forEach(function(item, index) {
          draft.withItemResponse(item.createResponse(participant.answers[index]));
        });
        response = draft.submit();
        byAnswers.set(key, response);
        added++;
        Logger.log(participant.id + ': submitted.');
      }
      registerRows.push([
        participant.id,
        response.getId(),
        response.getTimestamp(),
        'Imported from previously collected in-person feedback',
        'Not supplied'
      ].concat(participant.answers));
    });

    // Keep IDs and provenance outside the questionnaire. This also provides an
    // immediate, ordered copy of all imported answers, independent of how long
    // Google takes to update the automatically linked Form Responses tab.
    let register = spreadsheet.getSheetByName('Import register');
    if (!register) register = spreadsheet.insertSheet('Import register');
    const headers = [
      'Participant ID', 'Google Form response ID', 'Google submission / import time',
      'Source', 'Original interview date'
    ].concat(LEARNOVA_QUESTIONS.map(function(question, index) {
      return (index + 1) + '. ' + question;
    }));
    register.getRange(1, 1, 1, headers.length).setValues([headers]);
    register.getRange(2, 1, registerRows.length, headers.length).setValues(registerRows);
    register.setFrozenRows(1);
    register.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    register.getRange(2, 3, registerRows.length, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    register.getRange(1, 3).setNote('Google-generated import time, not the date the interview originally took place. Spreadsheet timezone: ' + spreadsheet.getSpreadsheetTimeZone());
    register.setColumnWidth(1, 120);
    register.setColumnWidth(2, 260);
    register.setColumnWidth(3, 210);
    register.setColumnWidth(4, 350);
    register.setColumnWidth(5, 180);
    register.setColumnWidths(6, LEARNOVA_QUESTIONS.length, 350);
    register.getRange(1, 1, registerRows.length + 1, headers.length).setWrap(true);
    SpreadsheetApp.flush();

    // Verify all 300 answers against the submitted Google Form responses.
    const finalKeys = new Set(form.getResponses().map(function(response) {
      return learnovaResponseKey_(response, items);
    }));
    const missing = LEARNOVA_PARTICIPANTS.filter(function(participant) {
      return !finalKeys.has(JSON.stringify(participant.answers));
    });
    if (missing.length) {
      throw new Error('Not yet verified: ' + missing.map(function(p) { return p.id; }).join(', ') + '. Run this same function again to resume.');
    }

    Logger.log('SUCCESS: All 20 participants and 300 answers verified in Google Forms.');
    Logger.log('Added this run: ' + added + '; already present: ' + reused + '.');
    Logger.log('FORM EDIT LINK: ' + form.getEditUrl());
    Logger.log('FORM FILL LINK: ' + form.getPublishedUrl());
    Logger.log('SPREADSHEET LINK: ' + spreadsheet.getUrl());
    Logger.log('Open the Form editor > Responses. On a fresh run, the response count is 20.');
    Logger.log('Participant IDs P01-P20 are mapped in the spreadsheet tab: Import register.');
    return {
      formEditUrl: form.getEditUrl(),
      formFillUrl: form.getPublishedUrl(),
      spreadsheetUrl: spreadsheet.getUrl(),
      verifiedParticipants: LEARNOVA_PARTICIPANTS.length,
      addedThisRun: added
    };
  } catch (error) {
    Logger.log('Stopped: ' + error.message);
    Logger.log('Keep this project and its Script Properties. Run the SAME function again to resume after fixing the issue.');
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function validateLearnovaData_() {
  if (LEARNOVA_QUESTIONS.length !== 15 || LEARNOVA_PARTICIPANTS.length !== 20) {
    throw new Error('Expected 15 questions and 20 participants. Paste the entire file.');
  }
  const ids = new Set();
  const answerSets = new Set();
  LEARNOVA_PARTICIPANTS.forEach(function(participant, index) {
    const expectedId = 'P' + String(index + 1).padStart(2, '0');
    if (participant.id !== expectedId || ids.has(participant.id)) {
      throw new Error('Missing, duplicated, or out-of-order participant ID: ' + participant.id);
    }
    if (participant.answers.length !== 15 || participant.answers.some(function(answer) {
      return typeof answer !== 'string' || !answer.trim();
    })) {
      throw new Error(participant.id + ' must have 15 nonempty text answers.');
    }
    const key = JSON.stringify(participant.answers);
    if (answerSets.has(key)) {
      throw new Error('Two participants have identical complete answer sets; review the data before importing.');
    }
    ids.add(participant.id);
    answerSets.add(key);
  });
}

function learnovaResponseKey_(response, items) {
  const answersByItemId = new Map();
  response.getItemResponses().forEach(function(itemResponse) {
    answersByItemId.set(itemResponse.getItem().getId(), itemResponse.getResponse());
  });
  return JSON.stringify(items.map(function(item) {
    return answersByItemId.has(item.getId()) ? answersByItemId.get(item.getId()) : null;
  }));
}
