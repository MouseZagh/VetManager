const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({testDir:'./tests/e2e', workers:1, reporter:'html', use:{baseURL:'http://127.0.0.1:5510',browserName:'chromium',trace:'retain-on-failure'},webServer:{command:'node backend/server.mjs',url:'http://127.0.0.1:5510',env:{PORT:"5510",DB_NAME:"vetmanager_test"},reuseExistingServer:false}});
