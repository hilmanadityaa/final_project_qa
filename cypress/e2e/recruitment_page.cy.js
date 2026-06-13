import loginPOM from '../support/finalProject_commands/login/loginPOM'
  import recruitmentPOM from '../support/finalProject_commands/recruitment/recruitmentPOM'
  import interceptRecruitment from '../support/finalProject_commands/recruitment/interceptRecruitment'
  import dataFinal from '../fixtures/users.json'

  describe('Recruitment Page Scenario', () => {
    Cypress.on('uncaught:exception', (err) => {
      // Mengabaikan error Network Error yang berasal dari aplikasi OrangeHRM
      // (misalnya akibat request yang dibatalkan saat navigasi antar halaman)
      if (err.message.includes('Network Error')) {
        return false
      }
    })

    beforeEach(() => {
      loginPOM.visit_login()
      loginPOM.login(dataFinal.valid_username, dataFinal.valid_password)
      loginPOM.login_success()

      interceptRecruitment.vacancies()
      recruitmentPOM.visit_recruitment()
      interceptRecruitment.waitVacancies()
    })

    it('TC001 - User navigates to the Recruitment page and the candidate list loads correctly', () => {
      recruitmentPOM.verify_recruitment_page_loaded()
      recruitmentPOM.elements.table_rows().should('have.length.greaterThan', 0)
    })

    it('TC002 - User opens the Add Candidate form from the Recruitment page', () => {
      recruitmentPOM.click_add()
      recruitmentPOM.elements.candidate_name_input().should('be.visible')
      recruitmentPOM.elements.candidate_email_input().should('be.visible')
    })

    it('TC003 - User adds a new candidate with valid first name, last name, and email', () => {
      interceptRecruitment.addCandidate()
      recruitmentPOM.add_candidate(
        dataFinal.candidateFirstName,
        dataFinal.candidateLastName,
        dataFinal.candidateEmail,
        dataFinal.vacancyName
      )
      interceptRecruitment.waitAddCandidate()

      recruitmentPOM.verify_candidate_added_success()
    })

    it('TC004 - User adds a candidate using an invalid email format', () => {
      recruitmentPOM.click_add()
      recruitmentPOM.fill_candidate_form(
        dataFinal.candidateFirstName,
        dataFinal.candidateLastName,
        dataFinal.candidateEmailInvalid
      )
      recruitmentPOM.click_save()

      recruitmentPOM.verify_email_validation_error()
    })

    it('TC005 - User attempts to save the Add Candidate form with empty required fields', () => {
      recruitmentPOM.click_add()
      recruitmentPOM.click_save()

      recruitmentPOM.verify_required_field_error(2)
    })

    it('TC006 - User adds a candidate and assigns a Vacancy from the dropdown', () => {
      interceptRecruitment.addCandidate()
      recruitmentPOM.add_candidate(
        dataFinal.candidateFirstName2,
        dataFinal.candidateLastName2,
        dataFinal.candidateEmail2,
        dataFinal.vacancyName
      )
      interceptRecruitment.waitAddCandidate()

      recruitmentPOM.verify_candidate_added_success()
    })

    it('TC007 - User searches for a candidate by name in the Recruitment list', () => {
      interceptRecruitment.candidates()
      recruitmentPOM.search_candidate_by_name(dataFinal.candidateFirstName)
      interceptRecruitment.waitCandidates()

      recruitmentPOM.verify_candidate_in_table(dataFinal.candidateFirstName)
    })

    it('TC008 - User clicks Cancel on the Add Candidate form and is redirected back without saving', () => {
      recruitmentPOM.click_add()
      recruitmentPOM.fill_candidate_form(
        dataFinal.candidateFirstName,
        dataFinal.candidateLastName,
        dataFinal.candidateEmail
      )
      recruitmentPOM.click_cancel()

      recruitmentPOM.verify_cancel_redirect()
    })
  })
