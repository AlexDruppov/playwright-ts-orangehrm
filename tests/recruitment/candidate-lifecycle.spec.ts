import { faker } from "@faker-js/faker"
import { test } from "../../fixtures/fixture";
import type { RecruitmentPage } from "../../pages/RecruitmentPage";
import { PageName } from "../../pages/emum/PageName";
import { TabName } from "../../pages/emum/TabName";

async function createCandidate(recruitmentPage: RecruitmentPage) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email();
    const contactNumber = faker.phone.imei();
    const candidateKeyword = faker.string.alphanumeric(12);
    const candidateNote = faker.lorem.sentence();

    await recruitmentPage.fillFirstName(firstName);
    await recruitmentPage.fillLastName(lastName);
    await recruitmentPage.fillInput('Email', email);
    await recruitmentPage.fillInput('Contact Number', contactNumber);
    const vacancyName = await recruitmentPage.selectRandomElement('Vacancy');
    const applicationDate = await recruitmentPage.selectDate('Date of Application', { month: 'January', year: '1990', day: '15' });

    await recruitmentPage.fillInput('Keywords', candidateKeyword);
    await recruitmentPage.fillInput('Notes', candidateNote);
    await recruitmentPage.clickBtn('Save');

    return {
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`,
        email,
        contactNumber,
        vacancyName,
        applicationDate,
        candidateKeyword,
        candidateNote
    }
}
test.describe('Candidate lifecycle', () => {
    const candidateStatusActions = ['Reject', 'Shortlist'] as const;
    for (const statusAction of candidateStatusActions) {
        test(`should ${statusAction.toLowerCase()} a candidate`, async ({ dashboardPage, recruitmentPage }) => {
            await dashboardPage.expectDashboardVisible();
            await recruitmentPage.switchPage(PageName.Recruitment);
            await recruitmentPage.clickBtn('Add');
            const candidate = await createCandidate(recruitmentPage);
            await recruitmentPage.clickBtn(statusAction);
            await recruitmentPage.clickBtn('Save');
            const candidateStatus = await recruitmentPage.getCandidateStatus();
            await recruitmentPage.switchTab(TabName.Candidates);
            await recruitmentPage.fillInput('Keywords', candidate.candidateKeyword);
            await recruitmentPage.clickBtn('Search')
            await recruitmentPage.checkTableCellValue(
                candidate.fullName,
                candidate.vacancyName,
                candidate.applicationDate,
                candidateStatus
            )
        })
    }
    test('should progress a candidate from shortlist to hire', async ({ dashboardPage, recruitmentPage }) => {
        test.setTimeout(60_000);
        const workflowSteps = ['Mark Interview Passed', 'Offer Job', 'Hire']
        const interviewTitle = faker.person.jobType();
        await dashboardPage.expectDashboardVisible();
        await recruitmentPage.switchPage(PageName.Recruitment);
        await recruitmentPage.clickBtn('Add');
        const candidate = await createCandidate(recruitmentPage);
        await recruitmentPage.clickBtn('Shortlist');
        await recruitmentPage.clickBtn('Save');
        const interviewDate = await recruitmentPage.getFutureDate();
        await recruitmentPage.scheduleInterview(interviewTitle, 'doe', interviewDate)
        for (const workflowAction of workflowSteps) {
            await recruitmentPage.moveThroughWorkflow(workflowAction)
        }
        const candidateStatus = await recruitmentPage.getCandidateStatus();
        await recruitmentPage.switchTab(TabName.Candidates);
        await recruitmentPage.fillInput('Keywords', candidate.candidateKeyword);
        await recruitmentPage.clickBtn('Search')
        await recruitmentPage.checkTableCellValue(
            candidate.fullName,
            candidate.vacancyName,
            candidate.applicationDate,
            candidateStatus
        )
    });
})