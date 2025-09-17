import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By

def test_login():
    driver = webdriver.Chrome()
    driver.get("https://system.netsuite.com")  # replace with sandbox/demo
    driver.find_element(By.ID, "userName").send_keys("test_user")
    driver.find_element(By.ID, "password").send_keys("test_password")
    driver.find_element(By.ID, "submitButton").click()

    assert "Home" in driver.title
    driver.quit()
