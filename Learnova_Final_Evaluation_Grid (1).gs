/**
 * Learnova Final Prototype — User Experience Evaluation
 * Run createLearnovaFinalEvaluation().
 *
 * Creates ONE Multiple choice grid with 15 rows and 6 columns.
 * Imports 20 separate responses, including participants with identical ratings.
 * Keeps participant IDs, supplied comments and source labels in a spreadsheet.
 * Re-run in the SAME project to resume; keep Script Properties intact.
 * Google submission timestamps are import times, not original collection dates.
 *
 * Source note: The supplied table labels participants as "Simulated participant"
 * and comments as "Illustrative overall comment". Those labels are preserved
 * in the Import register without changing the supplied ratings or comments.
 */
const FG_TITLE = 'Learnova Final Prototype — User Experience Evaluation';
const FG_DESCRIPTION = 'Use the updated Learnova prototype to explore account access, course discovery, learning, profile management, and accessibility. Rate each statement based on your experience.';
const FG_GRID_TITLE = 'Rate your experience with Learnova';
const FG_FORM_KEY = 'LEARNOVA_FINAL_GRID_FORM_ID_V1';
const FG_SHEET_KEY = 'LEARNOVA_FINAL_GRID_SHEET_ID_V1';
const FG_RESPONSE_PREFIX = 'LEARNOVA_FINAL_GRID_RESPONSE_V1_';

const FG_STATEMENTS = [
  "I could easily find the options to create an account, log in, or browse as a guest.",
  "The registration form provided the information and controls I needed to create an account.",
  "The password-reset result clearly explained whether the reset succeeded.",
  "I understood what to do next after resetting my password.",
  "I could easily find and use course search.",
  "I could change or clear my search without difficulty.",
  "I could open course details from a search result.",
  "Course details clearly showed my learning progress.",
  "I could identify how to start or continue a lesson.",
  "I could tell whether saving a course was successful.",
  "The enrolment confirmation clearly identified the course I joined.",
  "I could find my enrolled courses in My learning.",
  "I could edit my profile and understand whether my changes were saved.",
  "I could find accessibility information and understand how to report a barrier.",
  "Overall, I was satisfied with the updated Learnova prototype."
];

const FG_COLUMNS = [
  "1 — Strongly disagree",
  "2 — Disagree",
  "3 — Neither agree nor disagree",
  "4 — Agree",
  "5 — Strongly agree",
  "N/A — Did not attempt"
];

const FG_PARTICIPANTS = [
  {"id":"P01","ratings":[5,5,5,5,5,5,5,5,5,4,5,5,5,4,5],"comment":"The app was easy to follow. I could find the main actions quickly."},
  {"id":"P02","ratings":[5,4,5,5,5,5,5,4,5,5,5,5,5,4,5],"comment":"Search and course navigation felt clear. The confirmation messages helped me understand the results."},
  {"id":"P03","ratings":[4,5,5,4,5,5,5,5,5,5,5,4,5,5,5],"comment":"I could complete the account and course tasks with very little hesitation."},
  {"id":"P04","ratings":[5,5,4,5,5,4,5,5,5,5,5,5,4,5,5],"comment":"The course pages made it easy to check progress and continue learning."},
  {"id":"P05","ratings":[5,5,5,5,4,5,5,5,5,4,5,5,5,5,5],"comment":"The interface felt organised. I understood the next step on each screen."},
  {"id":"P06","ratings":[4,5,5,5,5,5,5,4,5,5,5,5,5,4,5],"comment":"Registration was straightforward, and I could reach my enrolled course easily."},
  {"id":"P07","ratings":[5,4,5,5,5,5,5,5,4,5,5,5,5,5,5],"comment":"I liked how clearly the app showed that my actions had succeeded."},
  {"id":"P08","ratings":[5,5,5,4,5,5,5,5,5,5,4,5,5,5,5],"comment":"Finding a course, opening its details, and starting a lesson felt smooth."},
  {"id":"P09","ratings":[5,5,5,5,5,4,5,5,5,5,5,5,4,5,5],"comment":"The navigation was easy to learn. I could move between the main areas confidently."},
  {"id":"P10","ratings":[4,5,4,5,5,5,5,5,5,5,5,5,5,5,5],"comment":"The profile controls were clear, and the save confirmation reassured me."},
  {"id":"P11","ratings":[5,5,5,5,5,5,4,5,5,4,5,5,5,5,5],"comment":"The layout helped me concentrate on the task. Important buttons were easy to identify."},
  {"id":"P12","ratings":[5,4,5,5,5,5,5,5,5,5,5,4,5,5,5],"comment":"I could understand the password-reset outcome and return to signing in."},
  {"id":"P13","ratings":[5,5,5,5,4,5,5,4,5,5,5,5,5,5,5],"comment":"The enrolment confirmation made it clear which course I had joined."},
  {"id":"P14","ratings":[4,5,5,5,5,5,5,5,5,5,5,5,5,4,5],"comment":"The app felt consistent across the account, course, and profile screens."},
  {"id":"P15","ratings":[5,5,5,4,5,5,5,5,5,5,4,5,5,5,5],"comment":"I could locate the accessibility information and understand the reporting route."},
  {"id":"P16","ratings":[5,5,4,5,5,5,5,5,5,5,5,5,4,5,5],"comment":"Search results were easy to explore, and changing the query was simple."},
  {"id":"P17","ratings":[5,5,5,5,5,4,5,5,5,5,5,4,5,5,5],"comment":"The progress information helped me decide where to resume my learning."},
  {"id":"P18","ratings":[4,5,5,5,5,5,5,5,5,4,5,5,5,5,5],"comment":"The prototype was comfortable to use. I rarely needed to search for the next action."},
  {"id":"P19","ratings":[5,4,5,5,5,5,5,5,5,5,5,5,5,4,5],"comment":"The guest browsing and account options were clearly presented."},
  {"id":"P20","ratings":[5,5,5,5,5,5,5,4,5,5,5,5,5,5,5],"comment":"Overall, the prototype felt clear and easy to use. I would feel confident exploring more courses."}
];

/** Select this function in the editor and click Run. */
function createLearnovaFinalEvaluation() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    validateFinalEvaluationData_();
    const props = PropertiesService.getScriptProperties();

    let form;
    const formId = props.getProperty(FG_FORM_KEY);
    if (formId) {
      form = FormApp.openById(formId);
    } else {
      form = FormApp.create(FG_TITLE, true);
      props.setProperty(FG_FORM_KEY, form.getId());
    }
    Logger.log('FORM EDIT LINK: ' + form.getEditUrl());

    form.setDescription(FG_DESCRIPTION);
    form.setCollectEmail(false);
    form.setLimitOneResponsePerUser(false);
    form.setPublishingSummary(false);
    form.setShuffleQuestions(false);
    form.setConfirmationMessage('Thank you for your Learnova evaluation.');

    const items = form.getItems();
    if (items.length > 1 ||
        (items.length === 1 && items[0].getType() !== FormApp.ItemType.GRID)) {
      throw new Error('Expected exactly one Multiple choice grid. Restore the original form structure before resuming.');
    }
    const grid = items.length ? items[0].asGridItem() : form.addGridItem();
    const rows = FG_STATEMENTS.map(function(statement, index) {
      return (index + 1) + '. ' + statement;
    });
    // Fresh Google grids can contain default titles, rows and columns.
    // Also repair the default grid left by the earlier failed execution.
    // Protect the existing structure once any responses have been submitted.
    const hasSubmittedResponses = form.getResponses().length > 0;
    if (hasSubmittedResponses && (
        grid.getTitle() !== FG_GRID_TITLE ||
        JSON.stringify(grid.getRows()) !== JSON.stringify(rows) ||
        JSON.stringify(grid.getColumns()) !== JSON.stringify(FG_COLUMNS))) {
      throw new Error('The grid was changed. Restore its original title, rows and columns before resuming.');
    }
    grid.setTitle(FG_GRID_TITLE)
      .setRows(rows)
      .setColumns(FG_COLUMNS)
      .setRequired(true)
      .clearValidation();
    // No one-per-column restriction: the same rating may be used on many rows.

    let spreadsheet;
    const sheetId = props.getProperty(FG_SHEET_KEY);
    if (sheetId) {
      spreadsheet = SpreadsheetApp.openById(sheetId);
    } else {
      spreadsheet = SpreadsheetApp.create('Learnova Final Evaluation — Ratings and Import Register');
      props.setProperty(FG_SHEET_KEY, spreadsheet.getId());
    }

    // New forms throw here until a response destination has been assigned.
    let destinationId = null;
    try {
      destinationId = form.getDestinationId();
    } catch (error) {
      if (!/no response destination/i.test(String(error.message))) throw error;
    }
    if (destinationId !== spreadsheet.getId()) {
      form.setDestination(FormApp.DestinationType.SPREADSHEET, spreadsheet.getId());
    }
    Logger.log('SPREADSHEET LINK: ' + spreadsheet.getUrl());

    if (form.supportsAdvancedResponderPermissions() && !form.isPublished()) {
      form.setPublished(true);
    }
    form.setAcceptingResponses(true);

    // Reserve every response already assigned to a participant.
    const storedIds = FG_PARTICIPANTS.map(function(participant) {
      return props.getProperty(FG_RESPONSE_PREFIX + participant.id);
    }).filter(Boolean);
    const reservedIds = new Set(storedIds);
    if (reservedIds.size !== storedIds.length) {
      throw new Error('Two participant IDs point to the same saved response. Review the saved import state.');
    }

    const byId = new Map();
    const unassignedByRatings = new Map();
    form.getResponses().forEach(function(response) {
      byId.set(response.getId(), response);
      if (!reservedIds.has(response.getId())) {
        const key = finalGridResponseKey_(response, grid);
        if (!unassignedByRatings.has(key)) unassignedByRatings.set(key, []);
        unassignedByRatings.get(key).push(response);
      }
    });

    let added = 0;
    const registerRows = [];
    const assignments = [];

    FG_PARTICIPANTS.forEach(function(participant) {
      const answers = participant.ratings.map(finalRatingLabel_);
      const expectedKey = JSON.stringify(answers);
      const propertyKey = FG_RESPONSE_PREFIX + participant.id;
      const savedResponseId = props.getProperty(propertyKey);
      let response;

      if (savedResponseId) {
        response = byId.get(savedResponseId);
        if (!response || finalGridResponseKey_(response, grid) !== expectedKey) {
          throw new Error('The saved response for ' + participant.id +
            ' is missing or changed. Review it before resuming.');
        }
        Logger.log(participant.id + ': already imported; skipped.');
      } else {
        // Consume each unassigned response only once. P08 and P15 have the
        // same ratings but still require TWO separate response submissions.
        const candidates = unassignedByRatings.get(expectedKey) || [];
        response = candidates.shift();
        if (response) {
          Logger.log(participant.id + ': recovered an earlier saved submission.');
        } else {
          response = form.createResponse()
            .withItemResponse(grid.createResponse(answers))
            .submit();
          added++;
          Logger.log(participant.id + ': submitted.');
        }
        props.setProperty(propertyKey, response.getId());
      }

      assignments.push({id: response.getId(), key: expectedKey});
      registerRows.push([
        participant.id,
        response.getId(),
        response.getTimestamp(),
        'Simulated participant (source table label)',
        participant.comment,
        'Not supplied'
      ].concat(participant.ratings));
    });

    let register = spreadsheet.getSheetByName('Import register');
    if (!register) register = spreadsheet.insertSheet('Import register');
    const headers = [
      'Participant ID',
      'Google Form response ID',
      'Google submission / import time',
      'Source table label',
      'Illustrative overall comment (as supplied)',
      'Original collection date'
    ].concat(rows);
    register.getRange(1, 1, 1, headers.length).setValues([headers]);
    register.getRange(2, 1, registerRows.length, headers.length).setValues(registerRows);
    register.setFrozenRows(1);
    register.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    register.getRange(2, 3, registerRows.length, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    register.getRange(1, 3).setNote(
      'Google-generated import time, not the original collection date. Spreadsheet timezone: ' +
      spreadsheet.getSpreadsheetTimeZone()
    );
    register.setColumnWidths(1, 4, 220);
    register.setColumnWidth(5, 500);
    register.setColumnWidth(6, 180);
    register.setColumnWidths(7, 15, 300);
    register.getRange(1, 1, 21, headers.length).setWrap(true);
    SpreadsheetApp.flush();

    // Check distinct saved response IDs as well as all 300 individual ratings.
    const finalById = new Map();
    form.getResponses().forEach(function(response) {
      finalById.set(response.getId(), finalGridResponseKey_(response, grid));
    });
    if (new Set(assignments.map(function(a) { return a.id; })).size !== 20 ||
        assignments.some(function(a) { return finalById.get(a.id) !== a.key; })) {
      throw new Error('Verification incomplete. Run the same function again to resume.');
    }

    Logger.log('SUCCESS: 20 distinct responses and all 300 ratings verified.');
    Logger.log('Added this run: ' + added + '.');
    Logger.log('FORM EDIT LINK: ' + form.getEditUrl());
    Logger.log('FORM FILL LINK: ' + form.getPublishedUrl());
    Logger.log('SPREADSHEET LINK: ' + spreadsheet.getUrl());
    Logger.log('Form editor > Responses shows the grid submissions.');
    Logger.log('Participant IDs and supplied comments are in the Import register tab.');
    return {
      formEditUrl: form.getEditUrl(),
      formFillUrl: form.getPublishedUrl(),
      spreadsheetUrl: spreadsheet.getUrl(),
      verifiedParticipants: 20,
      addedThisRun: added
    };
  } catch (error) {
    Logger.log('Stopped: ' + error.message);
    Logger.log('Keep this project and Script Properties. Re-run the same function after fixing the issue.');
    throw error;
  } finally {
    lock.releaseLock();
  }
}

function validateFinalEvaluationData_() {
  if (FG_STATEMENTS.length !== 15 || FG_COLUMNS.length !== 6 ||
      FG_PARTICIPANTS.length !== 20) {
    throw new Error('Expected 15 statements, 6 columns and 20 participants.');
  }
  FG_PARTICIPANTS.forEach(function(participant, index) {
    if (participant.id !== 'P' + String(index + 1).padStart(2, '0') ||
        participant.ratings.length !== 15 ||
        typeof participant.comment !== 'string') {
      throw new Error('Check participant data for ' + participant.id + '.');
    }
    participant.ratings.forEach(finalRatingLabel_);
  });
}

function finalRatingLabel_(rating) {
  if (rating === 'N/A') return FG_COLUMNS[5];
  if (typeof rating !== 'number' || !Number.isInteger(rating) ||
      rating < 1 || rating > 5) {
    throw new Error('Invalid rating: ' + rating + '. Use 1-5 or "N/A".');
  }
  return FG_COLUMNS[rating - 1];
}

function finalGridResponseKey_(response, grid) {
  const itemResponses = response.getItemResponses();
  for (let i = 0; i < itemResponses.length; i++) {
    if (itemResponses[i].getItem().getId() === grid.getId()) {
      return JSON.stringify(itemResponses[i].getResponse());
    }
  }
  return JSON.stringify(null);
}
