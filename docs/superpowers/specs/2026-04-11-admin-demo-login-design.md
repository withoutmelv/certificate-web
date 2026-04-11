# Admin Demo Login Design

Date: 2026-04-11

## Summary

Update the admin login page for demo use by changing the demo credentials to `test@test.com / 123456` and pre-filling those values in the login form.

## Goals

- Make tomorrow's demo login frictionless
- Keep the existing login flow unchanged beyond demo defaults
- Keep the demo credentials consistent between UI copy and server validation

## Chosen Approach

- Update the demo credential constants in the server action
- Update localized hint text
- Add default values to the login form inputs
- Cover the new defaults with a focused component test
