class interceptDirectory {

    //Employee Search Intercept
    employeeSearch() {
        cy.intercept('GET', '**/api/v2/directory/employees*').as('employeeSearch')
    }

    waitEmployeeSearch() {
        cy.wait('@employeeSearch').its('response.statusCode').should('eq', 200);
    }

    //Job Title Dropdown Intercept
    jobTitles() {
        cy.intercept('GET', '**/api/v2/admin/job-titles*').as('jobTitles')
    }

    waitJobTitles() {
        cy.wait('@jobTitles').its('response.statusCode').should('eq', 200);
    }

    //Location Dropdown Intercept
    locations() {
        cy.intercept('GET', '**/api/v2/admin/locations*').as('locations')
    }

    waitLocations() {
        cy.wait('@locations').its('response.statusCode').should('eq', 200);
    }

    //Empty Employee Search Result Intercept
    emptyEmployeeSearch() {
        cy.intercept('GET', '**/api/v2/directory/employees*', {
            statusCode: 200,
            body: {
                data: [],
                meta: { total: 0 }
            }
        }).as('emptyEmployeeSearch')
    }

    waitEmptyEmployeeSearch() {
        cy.wait('@emptyEmployeeSearch').its('response.statusCode').should('eq', 200);
    }
}

export default new interceptDirectory()
