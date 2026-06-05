Feature: Form validation

  Scenario: User can submit the form with valid data
    Given I open the form validation page
    When I fill the form with valid data
    And I submit the form
    Then the form should show a success message