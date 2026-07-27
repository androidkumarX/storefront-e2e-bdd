@regression
Feature: SEO fundamentals
  Organic traffic depends on pages exposing the basics: a reachable site
  and a title on every page.

  Scenario: The storefront responds successfully
    Then the "/" URL responds with status 200

  Scenario: The homepage has a non-empty title
    Given I am on the homepage
    Then the page title is not empty
