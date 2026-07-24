@regression
Feature: SEO fundamentals
  Organic traffic depends on pages exposing the basics correctly:
  crawlable robots.txt, a title on every page, one H1 per page.

  Scenario: robots.txt is served
    Then the "/robots.txt" URL responds with status 200

  Scenario: The homepage has a non-empty title
    Given I am on the homepage
    Then the page title is not empty

  Scenario: A category listing has exactly one H1
    Given I am on the "Men Tops" listing page
    Then the page has exactly one H1 heading
