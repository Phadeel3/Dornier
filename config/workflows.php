<?php

return [
    'travel_request' => [
         ['step_order' => 1, 'step_name' => 'Station Manager Approval', 'approver_type' => 'role', 'approver_role' => 'manager'],
        ['step_order' => 2, 'step_name' => 'Sub Unit Head Approval', 'approver_type' => 'role', 'approver_role' => 'sub_unit_head'],
        ['step_order' => 3, 'step_name' => 'Department Head Approval', 'approver_type' => 'role', 'approver_role' => 'department_head'],
        ['step_order' => 4, 'step_name' => 'Head of HR Approval', 'approver_type' => 'department_role', 'approver_role' => 'head_of_hr'],
        ['step_order' => 5, 'step_name' => 'Admin Department Approval', 'approver_type' => 'company_role', 'approver_role' => 'admin-department-registrar'],
        ['step_order' => 6, 'step_name' => 'Head Office Approval', 'approver_type' => 'company_role', 'approver_role' => 'md-office'],
        ['step_order' => 7, 'step_name' => 'Audit Department Approval', 'approver_type' => 'department_role', 'approver_role' => 'audit'],
        ['step_order' => 8, 'step_name' => 'Executive Director Approval', 'approver_type' => 'company_role', 'approver_role' => 'executive-director'],
        ['step_order' => 9, 'step_name' => 'Managing Director Approval', 'approver_type' => 'company_role', 'approver_role' => 'managing-director'],
        ['step_order' => 10, 'step_name' => 'Financial Controller Approval', 'approver_type' => 'company_role', 'approver_role' => 'financial-controller'],
        ['step_order' => 11, 'step_name' => 'Chief Accountant Approval', 'approver_type' => 'company_role', 'approver_role' => 'chief-accountant'],
        ['step_order' => 12, 'step_name' => 'Senior Accountant Approval', 'approver_type' => 'company_role', 'approver_role' => 'senior-accountant'],
        ['step_order' => 13, 'step_name' => 'Internal Control Approval', 'approver_type' => 'company_role', 'approver_role' => 'internal-control'],
    ],
    'leave_request' => [
        [
            'step_order' => 1,
            'approver_type' => 'role',
            'approver_role' => 'team_lead',
            'step_name' => 'Team Lead Approval',
        ],
        [
            'step_order' => 2,
            'approver_type' => 'role',
            'approver_role' => 'hr',
            'step_name' => 'HR Approval',
        ]
    ],
    // Add more request types as needed
];
