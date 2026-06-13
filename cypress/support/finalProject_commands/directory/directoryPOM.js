class directory_pom {
  elements = {
    directory_menu: () => cy.contains('.oxd-main-menu-item', 'Directory'),
    employee_name_input: () => cy.get('.employee-suggestion-wrapper input'),
    job_title_dropdown: () => cy.get('.oxd-select-text-input').eq(0),
    location_dropdown: () => cy.get('.oxd-select-text-input').eq(1),
    dropdown_option: (optionText) => cy.contains('.oxd-select-dropdown .oxd-select-option', optionText),
    search_button: () => cy.contains('button', 'Search'),
    reset_button: () => cy.contains('button', 'Reset'),
    employee_cards: () => cy.get('.orangehrm-directory-card'),
    employee_card_name: () => cy.get('.orangehrm-directory-card-header h4'),
    employee_card_job_title: () => cy.get('.orangehrm-directory-card-content-jobtitle'),
    no_records_message: () => cy.contains('No Records Found'),
    suggestion_list: () => cy.get('.employee-suggestion'),
  };

  //Navigation
  visit_directory() {
    this.elements.directory_menu().click();
    cy.url().should('include', '/directory');
  }

  //Actions
  search_by_employee_name(name) {
    this.elements.employee_name_input().type(name);
    cy.wait(500); // tunggu suggestion list muncul
  }

  select_employee_suggestion(name) {
    this.elements.suggestion_list().contains(name).click();
  }

  select_job_title(jobTitle) {
    this.elements.job_title_dropdown().click();
    this.elements.dropdown_option(jobTitle).click();
  }

  select_location(location) {
    this.elements.location_dropdown().click();
    this.elements.dropdown_option(location).click();
  }

  click_search() {
    this.elements.search_button().click();
  }

  click_reset() {
    this.elements.reset_button().click();
  }

  search_employee(name) {
    this.search_by_employee_name(name);
    this.click_search();
  }

  search_by_job_title_and_location(jobTitle, location) {
    this.select_job_title(jobTitle);
    this.select_location(location);
    this.click_search();
  }

  //Assertion
  verify_directory_page_loaded() {
    cy.url().should('include', '/directory');
    cy.contains('h6', 'Directory').should('be.visible');
  }

  verify_employee_card_visible(name) {
    this.elements.employee_card_name().should('contain.text', name);
  }

  verify_employee_count_at_least(count) {
    this.elements.employee_cards().should('have.length.at.least', count);
  }

  verify_job_title_in_results(jobTitle) {
    this.elements.employee_card_job_title().each(($el) => {
      cy.wrap($el).should('contain.text', jobTitle);
    });
  }

  verify_no_records_found() {
    this.elements.no_records_message().should('be.visible');
  }

  verify_reset_clears_filters() {
    this.elements.employee_name_input().should('have.value', '');
  }
}
export default new directory_pom();
