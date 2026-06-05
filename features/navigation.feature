Feature: Navigation

  Scenario: User can navigate from homepage to login page
    Given I open the homepage
    When I click the "Test Login Page" link
    Then I should be on the login page