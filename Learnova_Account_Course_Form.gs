/**
 * Learnova: Account and Course Experience
 * Run createLearnovaAccountCourseForm().
 * Creates 15 Paragraph questions and imports 20 interviews (300 answers).
 * Uses separate saved IDs from the earlier User Experience Feedback form.
 * Re-run in the SAME project to resume without importing the same answers again.
 * Google submission timestamps are import times, not original interview dates.
 */
const AC_TITLE = 'Learnova Mobile Prototype — Account and Course Experience';
const AC_DESCRIPTION = 'Attempt each task using the provided prototype. Explain what you tried, what happened, and anything that made the task difficult. If you cannot complete a task, describe where you stopped.';

const AC_QUESTIONS = [
  "You have just reset your password. Looking at the Password updated screen, explain whether you think the reset succeeded and what helped you decide.",
  "You want to create an account to enrol in Intro to Machine Learning. Describe how you would enter all the account details you need.",
  "You have just enrolled in a course and want to begin learning immediately. From Enrolment confirmed, describe how you would open the first lesson.",
  "Open the Intro to HTML and CSS course details. How would you check how much of the course you have completed?",
  "After resetting your password, you want to sign in with your new password. Describe how you would reach the login screen.",
  "Before submitting your registration, you want to review and confirm your agreement to the terms and privacy policy. Describe how you would do this.",
  "From the enrolment confirmation, explain how you would check which course you have joined.",
  "You want to keep Intro to HTML and CSS for later. Describe how you would save the course and how you would know it was saved.",
  "After reading the password-reset result, what would you do next? Explain whether the screen gives you enough guidance.",
  "You have entered your name and email address and want to finish creating your account and enrol. Describe your next step and its outcome.",
  "After enrolling, you want to find your course in My learning. Describe how you would get there from the confirmation screen.",
  "You want to resume Intro to HTML and CSS from its course details screen. Describe how you would continue your current lesson.",
  "Review the account-creation form. Explain whether you feel ready to submit your details and anything you would still need to complete.",
  "Before leaving the enrolment confirmation, explain how confident you are that you joined the intended course and what information you used.",
  "After attempting to save the HTML and CSS course, describe what feedback you expected and what you actually observed."
];

const AC_PARTICIPANTS = [
  {
    "id": "P01",
    "answers": [
      "The title said updated, but the message said failed. I was confused.",
      "I entered my name and email but could not find a password field.",
      "I could not find an action to start the first lesson.",
      "I could not see a progress percentage.",
      "I looked for a login button but could not find one.",
      "I could not find a consent checkbox or policy link.",
      "The course name was missing from the confirmation.",
      "I pressed Save but saw no response.",
      "I would try resetting again because the result was unclear.",
      "I could not find the account submission button.",
      "I could not find a My learning shortcut.",
      "I expected Continue near the bottom but could not find it.",
      "I still needed to set a password.",
      "I was unsure because the confirmation did not name the course.",
      "I expected a saved message or changed button, but neither appeared."
    ]
  },
  {
    "id": "P02",
    "answers": [
      "I thought it failed because I trusted the main message.",
      "The form showed name and email. I could not complete the password step.",
      "I looked below the lesson summary for a start button.",
      "I found course information but no completion indicator.",
      "There was no visible route back to login.",
      "I could not review or accept the policies from the form.",
      "I could see a lesson title but not the course title.",
      "Selecting Save did not show a confirmation.",
      "I would ask for help, although I could not see a help action here.",
      "I reached the end of the visible form without finding Submit.",
      "I looked for My learning and could not find it.",
      "I could not identify a direct resume action.",
      "The form felt incomplete because password entry was unavailable.",
      "My confidence was low because I could not verify the course.",
      "I expected Save to change to Saved. It stayed the same."
    ]
  },
  {
    "id": "P03",
    "answers": [
      "The success icon suggested it worked, but the failure message contradicted that.",
      "I could provide two details, but I could not set a password.",
      "I tried the lesson summary, but there was no clear start control.",
      "I could not tell how much of the course was complete.",
      "I could not find Back to log in.",
      "There was no visible agreement control.",
      "The confirmation did not identify the enrolled course.",
      "I selected Save and remained on the same screen.",
      "I would hesitate because I did not know whether the password had changed.",
      "I could not complete registration.",
      "I would try Back and look for My learning elsewhere.",
      "The course page did not provide a visible Continue button.",
      "I would need password entry and a submission action.",
      "I could not confidently confirm the enrolment.",
      "I expected a confirmation message but received none."
    ]
  },
  {
    "id": "P04",
    "answers": [
      "I was unsure which message to believe.",
      "I looked below email for the password field and found none.",
      "I could not begin the lesson directly.",
      "I checked near the course summary but found no progress bar.",
      "I looked at the bottom for a login link.",
      "I could not find where to agree to the terms.",
      "The lesson information did not clearly identify the course.",
      "The Save button appeared usable but gave no visible feedback.",
      "I would attempt the reset again.",
      "I could not find Create account and enrol.",
      "I could not locate a direct link to my courses.",
      "I looked for a sticky action near the bottom.",
      "I was not ready because the form was missing password entry.",
      "I would return to course details to check.",
      "I expected a saved state, but the interface stayed unchanged."
    ]
  },
  {
    "id": "P05",
    "answers": [
      "I assumed the reset failed after reading the message.",
      "Name and email were available, but password entry was missing.",
      "I could see the first lesson but not how to start it.",
      "I could not find my completion percentage.",
      "I could not navigate directly to login.",
      "I found no checkbox for policy consent.",
      "I could not check the course name on this screen.",
      "I pressed Save once and waited without receiving feedback.",
      "I wanted instructions about what to do after the failure.",
      "There was no visible submission control.",
      "I would leave the confirmation and search for My learning.",
      "I could not find a resume button.",
      "I would stop until the missing account steps were available.",
      "The missing course name reduced my confidence.",
      "I expected a toast or a saved icon, but saw neither."
    ]
  },
  {
    "id": "P06",
    "answers": [
      "The heading looked successful, so the failure text was surprising.",
      "I could not find where to create my account password.",
      "I searched below the first-lesson card for an action.",
      "Progress was unclear from the course details.",
      "I expected a button returning me to login.",
      "The form did not show a way to accept the policies.",
      "I could identify a lesson, but not the course itself.",
      "Saving did not produce a visible result.",
      "I would try signing in, but the screen did not help me get there.",
      "I could not submit the completed visible fields.",
      "My learning was not available as a direct action.",
      "I would inspect the syllabus because Continue was missing.",
      "I still needed a password and a way to submit.",
      "I was moderately confident from the previous step but wanted the course name here.",
      "I expected the button label to change after saving."
    ]
  },
  {
    "id": "P07",
    "answers": [
      "I could not determine whether the reset succeeded.",
      "I looked for a password input and could not find it.",
      "The confirmation had no obvious start-learning action.",
      "I could not see how far I had progressed.",
      "The login return action was missing.",
      "I could not review the policies from this page.",
      "There was no course name to verify.",
      "I pressed Save twice because the first press gave no response.",
      "I would seek clarification before trying another password.",
      "I could not find the final registration step.",
      "I looked for Go to My learning without finding it.",
      "I could not resume through a clear primary action.",
      "I did not feel ready to submit an incomplete form.",
      "I could not confirm that I joined the intended course.",
      "I expected a visible success indication but received none."
    ]
  },
  {
    "id": "P08",
    "answers": [
      "I trusted the failure message more than the title.",
      "The name and email fields were clear, but a password field was absent.",
      "I did not find a button for the first lesson.",
      "I looked around the course title for progress information.",
      "I could not find a login link.",
      "No agreement option was visible.",
      "The confirmation omitted the course title.",
      "I could not tell whether selecting Save had worked.",
      "I would request another reset link, but no guidance was shown.",
      "I could not finish account creation.",
      "I would use Back and look for another route.",
      "The bottom area did not show Continue.",
      "I needed to set a password before feeling ready.",
      "I wanted the exact course title before leaving.",
      "I expected Saved to appear, but the button remained Save."
    ]
  },
  {
    "id": "P09",
    "answers": [
      "The success icon and failure wording gave conflicting information.",
      "I could not complete the account details because password entry was missing.",
      "I checked the lesson card for a start control.",
      "I could not find a percentage or progress bar.",
      "I expected Back to log in below the result.",
      "I could not find the terms consent section.",
      "I could not identify the enrolled course from the confirmation.",
      "The Save action did not give feedback.",
      "I would wait rather than assume the password had changed.",
      "There was no submission button after the fields.",
      "I could not find a route directly to My learning.",
      "I would try the lesson list because there was no Continue action.",
      "The form did not provide everything needed to register.",
      "I was uncertain despite seeing “You’re enrolled”.",
      "I expected a confirmation toast and did not receive one."
    ]
  },
  {
    "id": "P10",
    "answers": [
      "I initially thought it succeeded, then noticed the failure message.",
      "I entered the available details but could not add a password.",
      "I could not start learning from this screen.",
      "The course details did not show my current progress.",
      "I could not reach login through a visible button.",
      "The policy agreement control was missing.",
      "I found no course title in the confirmation.",
      "Selecting Save produced no visible change.",
      "I would need clearer instructions about the next step.",
      "I looked for Create account and enrol but could not find it.",
      "I could not find the My learning action.",
      "I looked at the bottom for a resume control.",
      "I would not consider the registration process complete.",
      "I would revisit the previous page to verify the course.",
      "I expected a changed icon or message confirming the save."
    ]
  },
  {
    "id": "P11",
    "answers": [
      "The page gave me two different outcomes.",
      "I could not find a place to enter a password.",
      "I expected Start first lesson beneath the lesson details.",
      "I could not determine my completion level.",
      "I looked for a login button at the bottom.",
      "I could not find a checkbox or link for the policies.",
      "The confirmation did not show the course I joined.",
      "Save appeared active but did not respond visibly.",
      "I would repeat the reset because I was uncertain.",
      "I could not find a final action to enrol.",
      "There was no direct My learning shortcut.",
      "I could not find Continue on course details.",
      "The missing password field stopped me from finishing.",
      "I could not verify the enrolment from this screen alone.",
      "I expected confirmation that the course was saved."
    ]
  },
  {
    "id": "P12",
    "answers": [
      "I believed it failed, although the title suggested otherwise.",
      "I could enter my name and email only.",
      "I could see what the first lesson was, but not how to open it.",
      "I searched the summary and found no progress information.",
      "I could not see how to return to login.",
      "I could not confirm agreement to the terms.",
      "I would need to return to course details to check the title.",
      "I selected Save but did not know whether it succeeded.",
      "I wanted a clear next step after the result.",
      "The form had no visible submission action.",
      "I could not open My learning directly.",
      "I would look through the syllabus for the current lesson.",
      "I needed password entry and a working completion route.",
      "My confidence was low because the course was unnamed.",
      "I expected Save to become Saved, but it did not."
    ]
  },
  {
    "id": "P13",
    "answers": [
      "I was confused by the successful heading and failed result.",
      "Password entry was unavailable.",
      "I could not find the first-lesson button.",
      "The course completion percentage was missing.",
      "I expected a login return link but found none.",
      "There was no visible policy consent control.",
      "I could not see which course the confirmation referred to.",
      "The button gave no indication that saving had finished.",
      "I would try to log in independently.",
      "I could not finish registration through this screen.",
      "I would leave using Back and find my courses elsewhere.",
      "A direct resume action was unavailable.",
      "The visible fields did not cover all the account details I expected.",
      "I relied on the previous screen, but wanted confirmation here.",
      "I expected a success message after selecting Save."
    ]
  },
  {
    "id": "P14",
    "answers": [
      "I interpreted it as a failed reset.",
      "I looked beneath email for password entry.",
      "There was no obvious way to start the lesson.",
      "I could not check how much I had completed.",
      "The screen did not offer a route to sign in.",
      "I could not access or accept the policies here.",
      "The course title was not visible.",
      "I tried Save and saw no change.",
      "I would request another reset if I could find that action.",
      "I could not locate Create account and enrol.",
      "I looked for My learning near the bottom.",
      "I could not find a Continue button.",
      "I would stop because password and submission steps were missing.",
      "I was unsure that the intended course was enrolled.",
      "I expected a saved indication and received none."
    ]
  },
  {
    "id": "P15",
    "answers": [
      "The icon suggested success, but the wording suggested failure.",
      "The form lacked a password input.",
      "I could not open the first lesson through a clear control.",
      "I did not find a progress indicator.",
      "I could not go directly to login.",
      "I could not find an agreement checkbox.",
      "The first lesson was shown without the course name.",
      "Selecting Save did not confirm anything.",
      "I would need clarification before continuing.",
      "The visible form ended without a submission action.",
      "I could not find Go to My learning.",
      "I would inspect the syllabus to find another way to continue.",
      "I did not have enough controls to complete registration.",
      "The missing title made the confirmation difficult to verify.",
      "I expected a toast or a button change."
    ]
  },
  {
    "id": "P16",
    "answers": [
      "I could not confidently interpret the reset result.",
      "I entered name and email but could not set a password.",
      "I expected a prominent action below the lesson summary.",
      "I could not determine my current completion level.",
      "I found no login return action.",
      "I could not review or accept the policies.",
      "I could not identify the course from this page.",
      "Save remained unchanged after selection.",
      "I would try signing in to check whether the reset worked.",
      "I could not submit the form.",
      "I would try Back to reach my course.",
      "I could not find a direct resume action.",
      "Password entry was still required.",
      "I remembered selecting the course, but the confirmation did not verify it.",
      "I expected a clear saved confirmation."
    ]
  },
  {
    "id": "P17",
    "answers": [
      "I thought it failed because of the main result message.",
      "There was no password field to complete.",
      "I could not see where to start learning.",
      "Progress was absent from the course summary.",
      "I could not find Back to log in.",
      "The terms and privacy agreement section was missing.",
      "The course title was not shown.",
      "I pressed Save and waited without seeing feedback.",
      "I would repeat the reset process.",
      "I could not find the account completion button.",
      "My learning was not available from the confirmation.",
      "I looked for Continue in the bottom action area.",
      "I was not ready to submit because the form was incomplete.",
      "I could not confirm the exact course.",
      "I expected the Save action to acknowledge my selection."
    ]
  },
  {
    "id": "P18",
    "answers": [
      "The heading, icon, and message did not communicate a consistent result.",
      "I could only complete the name and email fields.",
      "I tried to find an action attached to the first lesson.",
      "I could not see a completion percentage.",
      "I expected a sign-in link after resetting.",
      "I could not confirm my consent.",
      "The confirmation lacked the enrolled course’s name.",
      "Saving did not produce visible feedback.",
      "I would ask for guidance because the result was unclear.",
      "There was no obvious way to submit and enrol.",
      "I could not open My learning directly.",
      "I would try the lesson list as an alternative route.",
      "I needed a password field and a submission button.",
      "I would check the course details again.",
      "I expected a saved state but observed the same button."
    ]
  },
  {
    "id": "P19",
    "answers": [
      "I was unsure whether my new password had been accepted.",
      "I looked for password entry but could not find it.",
      "I could not start the first lesson from the confirmation.",
      "The page did not show my course progress.",
      "There was no visible route back to login.",
      "The form did not provide policy consent.",
      "I could not see the course title.",
      "The Save button did not show a result.",
      "I would try logging in, although this screen did not explain how.",
      "I could not complete account creation.",
      "I expected a My learning button.",
      "I could not identify a resume control.",
      "The registration steps were incomplete.",
      "I could not verify the course from the confirmation alone.",
      "I expected a success message or changed label."
    ]
  },
  {
    "id": "P20",
    "answers": [
      "I read the failure message but noticed the contradictory success heading.",
      "I entered the available details and stopped at the missing password step.",
      "I could not find Start first lesson.",
      "I could not find any indication of how much I had finished.",
      "I looked at the top and bottom for a login route.",
      "I could not find where to accept the policies.",
      "The confirmation did not identify my enrolled course.",
      "I selected Save but could not confirm that it worked.",
      "I would need clearer guidance before continuing.",
      "I could not find the final registration action.",
      "I would return to course details to look for My learning.",
      "I could not resume through a visible Continue button.",
      "I needed password entry, consent, and an enrolment action.",
      "My confidence was limited because the course name was missing.",
      "I expected a saved confirmation, but nothing visibly changed."
    ]
  }
];

/** Select this function and click Run. */
function createLearnovaAccountCourseForm() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    validateAccountCourseData_();
    const props = PropertiesService.getScriptProperties();

    // Separate property names prevent reuse of the previous questionnaire.
    let form;
    const formId = props.getProperty('LEARNOVA_AC_FORM_ID_V1');
    if (formId) {
      form = FormApp.openById(formId);
    } else {
      form = FormApp.create(AC_TITLE, true);
      props.setProperty('LEARNOVA_AC_FORM_ID_V1', form.getId());
    }
    Logger.log('FORM EDIT LINK: ' + form.getEditUrl());

    form.setDescription(AC_DESCRIPTION);
    form.setCollectEmail(false);
    form.setLimitOneResponsePerUser(false);
    form.setShuffleQuestions(false);
    form.setPublishingSummary(false);
    form.setConfirmationMessage('Thank you for your Learnova feedback.');

    const existing = form.getItems();
    if (existing.length > AC_QUESTIONS.length) {
      throw new Error('The form has extra items. Restore its original 15-question structure before resuming.');
    }

    const items = AC_QUESTIONS.map(function(question, index) {
      const title = (index + 1) + '. ' + question;
      let item;
      if (index < existing.length) {
        if (existing[index].getType() !== FormApp.ItemType.PARAGRAPH_TEXT) {
          throw new Error('Question ' + (index + 1) + ' must be a Paragraph item.');
        }
        item = existing[index].asParagraphTextItem();
        const currentTitle = item.getTitle();
        if (currentTitle && currentTitle !== title) {
          throw new Error('Question ' + (index + 1) + ' was changed. Restore its original title before resuming.');
        }
        if (!currentTitle) item.setTitle(title);
      } else {
        item = form.addParagraphTextItem().setTitle(title);
      }
      return item;
    });

    let spreadsheet;
    const sheetId = props.getProperty('LEARNOVA_AC_SHEET_ID_V1');
    if (sheetId) {
      spreadsheet = SpreadsheetApp.openById(sheetId);
    } else {
      spreadsheet = SpreadsheetApp.create('Learnova Account and Course Experience — Responses');
      props.setProperty('LEARNOVA_AC_SHEET_ID_V1', spreadsheet.getId());
    }

    // FIX: getDestinationId() throws when a new Form has no destination.
    let destinationId = null;
    try {
      destinationId = form.getDestinationId();
    } catch (error) {
      if (!/no response destination/i.test(String(error.message))) {
        throw error;
      }
    }
    if (destinationId !== spreadsheet.getId()) {
      form.setDestination(
        FormApp.DestinationType.SPREADSHEET,
        spreadsheet.getId()
      );
    }
    Logger.log('SPREADSHEET LINK: ' + spreadsheet.getUrl());

    if (form.supportsAdvancedResponderPermissions() && !form.isPublished()) {
      form.setPublished(true);
    }
    form.setAcceptingResponses(true);

    // Match complete answer sets against the actual saved Form responses.
    const existingResponses = new Map();
    form.getResponses().forEach(function(response) {
      const key = accountCourseResponseKey_(response, items);
      if (!existingResponses.has(key)) existingResponses.set(key, response);
    });

    let added = 0;
    const rows = [];
    AC_PARTICIPANTS.forEach(function(participant) {
      const key = JSON.stringify(participant.answers);
      let response = existingResponses.get(key);
      if (response) {
        Logger.log(participant.id + ': already imported; skipped.');
      } else {
        const draft = form.createResponse();
        items.forEach(function(item, index) {
          draft.withItemResponse(item.createResponse(participant.answers[index]));
        });
        response = draft.submit();
        existingResponses.set(key, response);
        added++;
        Logger.log(participant.id + ': submitted.');
      }
      rows.push([
        participant.id,
        response.getId(),
        response.getTimestamp(),
        'Previously collected in-person feedback',
        'Not supplied'
      ].concat(participant.answers));
    });

    // Preserve participant IDs without adding an extra question to the Form.
    let register = spreadsheet.getSheetByName('Import register');
    if (!register) register = spreadsheet.insertSheet('Import register');
    const headers = [
      'Participant ID',
      'Google Form response ID',
      'Google submission / import time',
      'Source',
      'Original interview date'
    ].concat(AC_QUESTIONS.map(function(question, index) {
      return (index + 1) + '. ' + question;
    }));
    register.getRange(1, 1, 1, headers.length).setValues([headers]);
    register.getRange(2, 1, rows.length, headers.length).setValues(rows);
    register.setFrozenRows(1);
    register.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    register.getRange(2, 3, rows.length, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    register.getRange(1, 3).setNote(
      'Import time, not the original interview date. Spreadsheet timezone: ' +
      spreadsheet.getSpreadsheetTimeZone()
    );
    register.setColumnWidths(1, 5, 220);
    register.setColumnWidths(6, AC_QUESTIONS.length, 350);
    register.getRange(1, 1, rows.length + 1, headers.length).setWrap(true);
    SpreadsheetApp.flush();

    // Verify that all 300 answers exist in the Google Form itself.
    const saved = new Set(form.getResponses().map(function(response) {
      return accountCourseResponseKey_(response, items);
    }));
    const missing = AC_PARTICIPANTS.filter(function(participant) {
      return !saved.has(JSON.stringify(participant.answers));
    });
    if (missing.length) {
      throw new Error('Not yet verified: ' +
        missing.map(function(p) { return p.id; }).join(', ') +
        '. Run the same function again to resume.');
    }

    Logger.log('SUCCESS: All 20 participants / 300 answers verified in Google Forms.');
    Logger.log('Added this run: ' + added + '. Already present: ' + (20 - added) + '.');
    Logger.log('FORM EDIT LINK: ' + form.getEditUrl());
    Logger.log('FORM FILL LINK: ' + form.getPublishedUrl());
    Logger.log('SPREADSHEET LINK: ' + spreadsheet.getUrl());
    Logger.log('Open the Form editor > Responses. A fresh import contains 20 responses.');
    Logger.log('Participant IDs P01-P20 are mapped in the Import register tab.');

    return {
      formEditUrl: form.getEditUrl(),
      formFillUrl: form.getPublishedUrl(),
      spreadsheetUrl: spreadsheet.getUrl(),
      verifiedParticipants: 20,
      addedThisRun: added
    };
  } catch (error) {
    Logger.log('Stopped: ' + error.message);
    Logger.log('Keep this project and its Script Properties. Run the same function again to resume after fixing the issue.');
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function validateAccountCourseData_() {
  if (AC_QUESTIONS.length !== 15 || AC_PARTICIPANTS.length !== 20) {
    throw new Error('Expected 15 questions and 20 participants. Paste the entire code.');
  }
  const answerSets = new Set();
  AC_PARTICIPANTS.forEach(function(participant, index) {
    const expectedId = 'P' + String(index + 1).padStart(2, '0');
    if (participant.id !== expectedId ||
        participant.answers.length !== 15 ||
        participant.answers.some(function(answer) {
          return typeof answer !== 'string' || !answer.trim();
        })) {
      throw new Error('Check the ID and 15 answers for ' + participant.id + '.');
    }
    const key = JSON.stringify(participant.answers);
    if (answerSets.has(key)) {
      throw new Error('Two complete answer sets are identical. Review the data before importing.');
    }
    answerSets.add(key);
  });
}

function accountCourseResponseKey_(response, items) {
  const answersById = new Map();
  response.getItemResponses().forEach(function(itemResponse) {
    answersById.set(
      itemResponse.getItem().getId(),
      itemResponse.getResponse()
    );
  });
  return JSON.stringify(items.map(function(item) {
    return answersById.has(item.getId()) ? answersById.get(item.getId()) : null;
  }));
}
