class interceptRecruitment {

    //Vacancies List Intercept
    vacancies() {
        cy.intercept('GET', '**/api/v2/recruitment/vacancies*').as('vacancies')
    }

    waitVacancies() {
        cy.wait('@vacancies').its('response.statusCode').should('eq', 200);
    }

    //Candidates List Intercept
    candidates() {
        cy.intercept('GET', '**/api/v2/recruitment/candidates*').as('candidates')
    }

    waitCandidates() {
        cy.wait('@candidates').its('response.statusCode').should('eq', 200);
    }

    //Add Candidate Intercept
    addCandidate() {
        cy.intercept('POST', '**/api/v2/recruitment/candidates').as('addCandidate')
    }

    waitAddCandidate() {
        cy.wait('@addCandidate').its('response.statusCode').should('eq', 200);
    }

    //Job Titles Dropdown Intercept
    jobTitles() {
        cy.intercept('GET', '**/api/v2/admin/job-titles*').as('jobTitles')
    }

    waitJobTitles() {
        cy.wait('@jobTitles').its('response.statusCode').should('eq', 200);
    }

    //Vacancy Detail Intercept
    vacancyDetail() {
        cy.intercept('GET', '**/api/v2/recruitment/vacancies/*').as('vacancyDetail')
    }

    waitVacancyDetail() {
        cy.wait('@vacancyDetail').its('response.statusCode').should('eq', 200);
    }

    //Delete Candidate Intercept
    deleteCandidate() {
        cy.intercept('DELETE', '**/api/v2/recruitment/candidates*').as('deleteCandidate')
    }

    waitDeleteCandidate() {
        cy.wait('@deleteCandidate').its('response.statusCode').should('eq', 200);
    }
}

export default new interceptRecruitment()
