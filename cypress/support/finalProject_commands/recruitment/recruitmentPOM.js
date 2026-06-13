class recruitment_pom {
  elements = {
    recruitment_menu: () => cy.contains('.oxd-main-menu-item', 'Recruitment'),
    add_button: () => cy.contains('button', 'Add'),
    candidate_name_input: () => cy.get('input[name="firstName"]'),
    candidate_lastname_input: () => cy.get('input[name="lastName"]'),
    candidate_email_input: () => cy.get('input[name="email"]'),
    vacancy_dropdown: () => cy.get('.oxd-select-text-input').first(),
    dropdown_option: (optionText) => cy.contains('.oxd-select-dropdown .oxd-select-option', optionText),
    save_button: () => cy.contains('button', 'Save'),
    cancel_button: () => cy.contains('button', 'Cancel'),
    candidate_name_filter: () => cy.get('.oxd-table-filter-area input').first(),
    search_button: () => cy.contains('button', 'Search'),
    reset_button: () => cy.contains('button', 'Reset'),
    table_rows: () => cy.get('.oxd-table-card'),
    table_cell_name: () => cy.get('.oxd-table-cell').contains('div', ''),
    no_records_message: () => cy.contains('No Records Found'),
    success_toast: () => cy.get('.oxd-toast'),
    delete_button: (row) => row.find('button[type="button"]').last(),
    confirm_delete_button: () => cy.contains('button', 'Yes, Delete'),
    candidate_status_dropdown: () => cy.get('.oxd-select-text-input').eq(1),
    page_title: () => cy.get('.oxd-topbar-header-breadcrumb h6'),
  };

  //Navigation
  visit_recruitment() {
    this.elements.recruitment_menu().click();
    cy.url().should('include', '/recruitment');
  }

  click_add() {
    this.elements.add_button().click();
    cy.url().should('include', '/addCandidate');
  }

  //Actions
  fill_candidate_form(firstName, lastName, email) {
    this.elements.candidate_name_input().type(firstName);
    this.elements.candidate_lastname_input().type(lastName);
    this.elements.candidate_email_input().type(email);
  }

  select_vacancy(vacancyName) {
    this.elements.vacancy_dropdown().click();
    this.elements.dropdown_option(vacancyName).click();
  }

  click_save() {
    this.elements.save_button().click();
  }

  click_cancel() {
    this.elements.cancel_button().click();
  }

  add_candidate(firstName, lastName, email, vacancyName) {
    this.click_add();
    this.fill_candidate_form(firstName, lastName, email);
    if (vacancyName) {
      this.select_vacancy(vacancyName);
    }
    this.click_save();
  }

  search_candidate_by_name(name) {
    this.elements.candidate_name_filter().type(name);
    this.elements.search_button().click();
  }

  click_reset() {
    this.elements.reset_button().click();
  }

  //Assertion
  verify_recruitment_page_loaded() {
    cy.url().should('include', '/recruitment');
    this.elements.page_title().should('be.visible');
  }

  verify_candidate_added_success() {
    this.elements.success_toast().should('be.visible');
    cy.url().should('include', '/viewCandidates');
  }

  verify_email_validation_error() {
    cy.get('.oxd-input-group__message').should('contain.text', 'Invalid')
  }

  verify_required_field_error(expectedCount) {
    cy.get('.oxd-input-group__message')
      .should('have.length.at.least', expectedCount)
      .and('contain.text', 'Required');
  }

  verify_candidate_in_table(name) {
    this.elements.table_rows().should('contain.text', name);
  }

  verify_no_records_found() {
    this.elements.no_records_message().should('be.visible');
  }

  verify_reset_clears_filter() {
    this.elements.candidate_name_filter().should('have.value', '');
  }

  verify_cancel_redirect() {
    cy.url().should('include', '/recruitment');
  }
}
export default new recruitment_pom();
