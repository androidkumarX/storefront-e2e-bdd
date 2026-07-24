@regression
Feature: Product listing - breadcrumbs
  Breadcrumbs anchor the shopper (and search engines) in the catalog tree.

  Scenario: A category listing shows its breadcrumb trail
    Given I am on the "Men Tops" listing page
    Then the breadcrumb trail starts with "Home"
    And the breadcrumb trail contains "Men"
