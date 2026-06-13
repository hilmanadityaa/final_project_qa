  import loginPOM from '../support/finalProject_commands/login/loginPOM'
  import directoryPOM from '../support/finalProject_commands/directory/directoryPOM'
  import interceptDirectory from '../support/finalProject_commands/directory/interceptDirectory'
  import dataFinal from '../fixtures/users.json'

  describe('Directory Page Scenario', () => {
    beforeEach(() => {
      loginPOM.visit_login()
      loginPOM.login(dataFinal.valid_username, dataFinal.valid_password)
      loginPOM.login_success()

      interceptDirectory.jobTitles()
      interceptDirectory.locations()
      directoryPOM.visit_directory()
      interceptDirectory.waitJobTitles()
      interceptDirectory.waitLocations()
    })

    it('TC001 - User navigates to the Directory page and the page loads correctly', () => {
      directoryPOM.verify_directory_page_loaded()
      directoryPOM.elements.employee_cards().should('have.length.greaterThan', 0)
    })

    it('TC002 - User searches for an employee by a valid employee name', () => {
      interceptDirectory.employeeSearch()
      directoryPOM.search_by_employee_name(dataFinal.employeeName)
      directoryPOM.select_employee_suggestion(dataFinal.employeeName)
      directoryPOM.click_search()
      interceptDirectory.waitEmployeeSearch()

      directoryPOM.verify_employee_card_visible(dataFinal.employeeName)
    })

    it('TC003 - User searches for an employee using an invalid/non-existent employee name', () => {
      directoryPOM.search_by_employee_name(dataFinal.employeeNameInvalid)
      directoryPOM.elements.suggestion_list().should('not.exist')
    })

    it('TC004 - User searches employees by selecting a Job Title filter', () => {
      interceptDirectory.employeeSearch()
      directoryPOM.select_job_title(dataFinal.jobtitle)
      directoryPOM.click_search()
      interceptDirectory.waitEmployeeSearch()

      directoryPOM.verify_job_title_in_results(dataFinal.jobtitle)
    })

    it('TC005 - User searches employees by selecting a Location filter', () => {
      interceptDirectory.employeeSearch()
      directoryPOM.select_location(dataFinal.location)
      directoryPOM.click_search()
      interceptDirectory.waitEmployeeSearch()

      directoryPOM.verify_employee_count_at_least(1)
    })

    it('TC006 - User searches employees by combining Job Title and Location filters', () => {
      interceptDirectory.employeeSearch()
      directoryPOM.search_by_job_title_and_location(dataFinal.jobtitle, dataFinal.location)
      interceptDirectory.waitEmployeeSearch()

      directoryPOM.verify_job_title_in_results(dataFinal.jobtitle)
    })

    it('TC007 - User clicks the Reset button and all filters are cleared', () => {
      directoryPOM.search_by_employee_name(dataFinal.employeeName)
      directoryPOM.click_reset()

      directoryPOM.verify_reset_clears_filters()
    })

    it('TC008 - User searches with filters that return no matching employees', () => {
      interceptDirectory.emptyEmployeeSearch()
      directoryPOM.select_job_title(dataFinal.jobtitle)
      directoryPOM.select_location(dataFinal.locationNoMatch)
      directoryPOM.click_search()
      interceptDirectory.waitEmptyEmployeeSearch()

      directoryPOM.verify_no_records_found()
    })
  })
