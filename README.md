# exp6-3

Title
Account Transfer System with Balance Validation in Node.js

Objective
Learn how to implement a secure money transfer API in Node.js and MongoDB without using database transactions. This task helps you understand how to perform dependent multi-document updates by carefully validating balances and handling errors in application logic to ensure consistent and correct results.

Task Description
Create a Node.js and Express.js application with a MongoDB database to simulate a bank account transfer system. Implement an API endpoint to transfer money from one user account to another. Before updating balances, check if the sender has enough balance and proceed only if the condition is satisfied. Even though database-level transactions are not used, ensure logical correctness through proper validation and sequential updates. Return meaningful error messages when the sender's balance is insufficient or if either account does not exist. Test the API using sample user accounts, and demonstrate both successful and failed transfer scenarios to show how logical checks prevent invalid state updates.
