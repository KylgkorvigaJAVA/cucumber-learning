Feature: Login

  Scenario: User can login with valid credentials
    Given I open the login page
    When I login with username "practice" and password "SuperSecretPassword!"
    Then I should see the secure area