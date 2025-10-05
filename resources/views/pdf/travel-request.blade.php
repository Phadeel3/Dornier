<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Travel Request - {{ $request->reference_code }}</title>
    <style>
        @page {
            margin: 8px 15px;
            size: A4;
        }
        
        body {
            font-family: "DejaVu Sans", sans-serif;
            background-color: #ffffff;
            position: relative;
            font-size: 11px;
            line-height: 1.3;
            margin: 0;
            padding: 0;
        }
        
        .watermark {
            position: fixed;
            top: 40%;
            left: 0;
            width: 100%;
            text-align: center;
            opacity: 0.08;
            font-size: 120px;
            transform: rotate(-45deg);
            z-index: -1000;
            color: #28a745;
            font-weight: bold;
        }
        
        /* PAID Stamp Styles */
        .paid-stamp {
            position: fixed;
            top: 25%;
            right: 12%;
            width: 200px;
            height: 80px;
            border: 8px solid #28a745;
            background-color: rgba(40, 167, 69, 0.1);
            transform: rotate(15deg);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 10px;
        }
        .paid-stamp-text {
            color: #28a745;
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 4px;
            text-align: center;
        }
        .paid-stamp-date {
            position: absolute;
            bottom: -25px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 12px;
            color: #28a745;
            font-weight: bold;
        }
        
        /* MD Office Received Stamp Styles */
        .md-office-stamp {
            position: fixed;
            top: 20%;
            right: 10%;
            width: 220px;
            height: 90px;
            border: 3px solid #000000;
            background-color: rgba(0, 0, 0, 0.05);
            transform: rotate(-15deg);
            z-index: 500;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
        }
        .md-office-stamp-text {
            color: #000000;
            font-size: 24px;
            font-weight: normal;
            letter-spacing: 2px;
            text-align: center;
            line-height: 1.2;
        }
        .md-office-stamp-date {
            position: absolute;
            bottom: -25px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 11px;
            color: #000000;
            font-weight: normal;
        }
        
        .header-section {
            margin-bottom: 12px;
        }
        
        .logo {
            text-align: center;
            margin-bottom: 8px;
        }
        .logo img {
            max-width: 140px;
            height: auto;
        }
        
        h2 {
            text-align: center;
            margin-bottom: 12px;
            color: #28a745;
            font-size: 16px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        h3 {
            color: #28a745;
            margin-top: 15px;
            margin-bottom: 8px;
            border-bottom: 2px solid #28a745;
            padding-bottom: 4px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11px;
            margin-bottom: 10px;
        }
        
        th, td {
            border: 1px solid #28a745;
            padding: 6px;
            vertical-align: top;
        }
        
        th {
            background-color: #e9f7ef;
            color: #155724;
            text-align: left;
            font-weight: bold;
        }
        
        td {
            background-color: #ffffff;
            color: #007bff;
        }
        
        .info-table th {
            width: 22%;
            padding: 8px 6px;
            font-size: 11px;
        }
        .info-table td {
            width: 28%;
            padding: 8px 6px;
            font-size: 11px;
        }
        
        .purpose-section {
            margin: 12px 0;
        }
        .purpose-section td {
            min-height: 40px;
            padding: 10px;
            font-size: 11px;
            line-height: 1.4;
        }
        
        .expense-table {
            margin: 12px 0;
        }
        .expense-table th {
            background-color: #28a745;
            color: white;
            text-align: center;
            font-weight: bold;
            font-size: 10px;
            padding: 8px 4px;
            text-transform: uppercase;
        }
        .expense-table td {
            text-align: center;
            padding: 8px 4px;
            font-size: 11px;
        }
        .expense-amount {
            font-weight: bold;
            font-size: 12px;
        }
        .total-amount {
            background-color: #ffc107;
            font-weight: bold;
            font-size: 14px;
            color: #000;
            padding: 10px;
        }
        .expense-label {
            background-color: #e9f7ef;
            font-weight: bold;
            text-align: left;
            color: #155724;
        }
        
        .amount-words-row {
            background-color: #e9f7ef;
            font-weight: bold;
            color: #007bff;
            font-style: italic;
        }
        
        .travel-modes {
            font-size: 12px;
            padding: 10px;
        }
        .checkbox {
            display: inline-block;
            width: 14px;
            height: 14px;
            border: 2px solid #28a745;
            margin-right: 6px;
            text-align: center;
            line-height: 10px;
            font-size: 10px;
            font-weight: bold;
        }
        .checkbox.checked {
            background-color: #28a745;
            color: white;
        }
        .mode-option {
            margin-right: 15px;
            font-weight: bold;
            white-space: nowrap;
        }
        
        .approval-table {
            margin-top: 15px;
            border: 2px solid #28a745;
        }
        .approval-table th {
            background-color: #28a745;
            color: white;
            text-align: center;
            font-weight: bold;
            width: 11.11%;
            font-size: 9px;
            padding: 8px 3px;
            text-transform: uppercase;
        }
        .approval-table td {
            text-align: center;
            padding: 12px 4px;
            width: 11.11%;
            font-size: 9px;
            min-height: 80px;
            vertical-align: middle;
        }
        
        .signature-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 70px;
        }
        
        .approval-checkbox {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid #28a745;
            margin-bottom: 5px;
            position: relative;
        }
        .approval-checkbox.checked {
            background-color: #28a745;
        }
        .approval-checkbox.checked::after {
            content: "✓";
            color: white;
            font-size: 12px;
            font-weight: bold;
            position: absolute;
            top: -2px;
            left: 1px;
        }
        .approval-checkbox.denied {
            background-color: #dc3545;
            border-color: #dc3545;
        }
        .approval-checkbox.denied::after {
            content: "✗";
            color: white;
            font-size: 12px;
            font-weight: bold;
            position: absolute;
            top: -2px;
            left: 2px;
        }
        
        .status-text {
            font-size: 9px;
            margin-top: 3px;
            font-weight: bold;
        }
        .approved {
            color: #28a745;
        }
        .approved-blue {
            color: #007bff;
        }
        .approved-red {
            color: #dc3545;
        }
        .approved-black {
            color: #000000;
        }
        .denied {
            color: #dc3545;
        }
        .pending {
            color: #6c757d;
        }
        .date-text {
            font-size: 8px;
            color: #6c757d;
            margin-top: 2px;
        }
        
        .ca-approved {
            background-color: #d4edda !important;
            border: 2px solid #28a745 !important;
        }
        
        .payment-section {
            margin-top: 15px;
        }
        .payment-table {
            border: 2px solid #28a745;
        }
        .payment-table th {
            background-color: #28a745;
            color: white;
            font-weight: bold;
            font-size: 10px;
            padding: 8px 6px;
            text-transform: uppercase;
        }
        .payment-table td {
            padding: 10px 6px;
            font-size: 10px;
            min-height: 35px;
        }
        
        .footer {
            position: fixed;
            bottom: 12px;
            left: 0;
            width: 100%;
            text-align: center;
            font-size: 10px;
            color: #6c757d;
            border-top: 2px solid #28a745;
            padding-top: 8px;
            background-color: white;
        }
        .footer-text {
            font-weight: bold;
            color: #28a745;
            font-size: 11px;
        }
        
        .form-number {
            position: absolute;
            top: 8px;
            right: 18px;
            font-size: 11px;
            font-weight: bold;
            background: #e9f7ef;
            padding: 8px 12px;
            border: 2px solid #28a745;
            color: #155724;
            border-radius: 5px;
        }
        
        .status-box {
            margin-top: 12px;
            padding: 10px;
            border: 2px solid #28a745;
            background-color: #d4edda;
            border-radius: 5px;
            text-align: center;
        }
        .status-box h4 {
            margin: 0;
            font-size: 14px;
            color: #155724;
            font-weight: bold;
        }
        .status-box p {
            margin: 5px 0 0 0;
            font-size: 10px;
            color: #155724;
            font-weight: bold;
        }
        
        .travel-details {
            margin: 12px 0;
        }
    </style>
</head>
<body>
    <div class="watermark">DORNIER AVIATION</div>
    
    @php
        // Check if request is completed (all approval steps approved)
        $isCompleted = $request->status === 'approved';
        $lastApprovalStep = $request->approvalSteps->where('status', 'approved')->last();
        
        // Get MD Office approval step (adjust based on your approval workflow)
        $mdOfficeStep = $request->approvalSteps->where('step_name', 'LIKE', '%office%')->where('status', 'approved')->first();
    @endphp

    @if($isCompleted && $lastApprovalStep)
    <div class="paid-stamp">
        <div>
            <div class="paid-stamp-text">PAID</div>
            <div class="paid-stamp-date">{{ $lastApprovalStep->approved_at->format('M d, Y') }}</div>
        </div>
    </div>
    @endif

    @if($mdOfficeStep)
    <div class="md-office-stamp">
        <div>
            <div class="md-office-stamp-text">RECEIVED<br>MD'S OFFICE</div>
            <div class="md-office-stamp-date">{{ $mdOfficeStep->approved_at->format('M d, Y') }}</div>
        </div>
    </div>
    @endif
    
    <div class="form-number">Form No. {{ $request->reference_code }}</div>
    
    <div class="header-section">
        <div class="logo">
            @php
                // Path to your company logo
                $logoPath = public_path('images/DORNIER LOGO.png'); // Try different extensions
                if (!file_exists($logoPath)) {
                    $logoPath = public_path('images/DORNIER LOGO.jpg');
                }
                if (!file_exists($logoPath)) {
                    $logoPath = public_path('images/DORNIER LOGO.jpeg');
                }
                
                $logoBase64 = '';
                
                if (file_exists($logoPath)) {
                    $logoType = pathinfo($logoPath, PATHINFO_EXTENSION);
                    $logoData = file_get_contents($logoPath);
                    $logoBase64 = 'data:image/' . $logoType . ';base64,' . base64_encode($logoData);
                }
            @endphp
            
            @if($logoBase64)
                <img src="{{ $logoBase64 }}" alt="DORNIER LOGO" style="max-width: 140px; height: auto;">
            @else
                <div style="color: #28a745; font-weight: bold; font-size: 20px;">DORNIER AVIATION</div>
            @endif
        </div>
        <h2>Travel Approval/Expense Request Form</h2>
    </div>

    <!-- Employee Information -->
    <table class="info-table">
        <tr>
            <th>Name and Signature</th>
            <td>{{ $user->name }}</td>
            <th>Employee ID</th>
            <td>{{ $user->employee_code }}</td>
        </tr>
        <tr>
            <th>Department</th>
            <td>{{ $user->department->name ?? 'N/A' }}</td>
            <th>Date</th>
            <td>{{ $request->created_at->format('M d, Y') }}</td>
        </tr>
        <tr>
            <th>Destination</th>
            <td colspan="3" style="font-weight: bold; font-size: 14px; color: #28a745;">{{ $travel->destination }}</td>
        </tr>
    </table>

    <!-- Purpose of Travel -->
    <table class="purpose-section">
        <tr>
            <th style="width: 25%;">Purpose of Travelling</th>
            <td colspan="3">{!! nl2br(e($travel->purpose)) !!}</td>
        </tr>
    </table>

    <!-- Travel Details -->
    <table class="info-table travel-details">
        <tr>
            <th>Travel Date</th>
            <td style="font-weight: bold; color: #28a745;">
                {{ $travel->departure_date ? $travel->departure_date->format('M d, Y') : 'N/A' }}
            </td>
            <th>Return Date</th>
            <td style="font-weight: bold; color: #28a745;">
                {{ $travel->return_date ? $travel->return_date->format('M d, Y') : 'N/A' }}
            </td>
        </tr>
        <tr>
            <th>Mode of Travel</th>
            <td colspan="3" class="travel-modes">
                @foreach(['Air', 'Road', 'Train'] as $mode)
                    <span class="mode-option">
                        <span class="checkbox {{ in_array($mode, $travel->mode_of_transport ?? []) ? 'checked' : '' }}">
                            {{ in_array($mode, $travel->mode_of_transport ?? []) ? '✓' : '' }}
                        </span>
                        {{ $mode }}
                    </span>
                @endforeach
            </td>
        </tr>
    </table>

    <!-- Expenses Table -->
    @php
        $dailyExpenses = $travel->daily_expenses[0] ?? [];
        $transportation = (float)($dailyExpenses['transportation'] ?? 0);
        $accommodation = (float)($dailyExpenses['accommodation'] ?? 0);
        $feeding = (float)($dailyExpenses['feeding'] ?? 0);
        $localTransport = (float)($dailyExpenses['local_transportation'] ?? 0);
        $total = $transportation + $accommodation + $feeding + $localTransport;
        
        function numberToWords($number, $addCurrency = true) {
            $ones = array('', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen');
            $tens = array('', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety');
            
            if ($number == 0) return $addCurrency ? 'zero naira only' : 'zero';
            if ($number < 0) return 'minus ' . numberToWords(abs($number), $addCurrency);
            
            $words = '';
            
            if ($number >= 1000000000) {
                $billions = floor($number / 1000000000);
                $words .= numberToWords($billions, false) . ' billion ';
                $number %= 1000000000;
            }
            
            if ($number >= 1000000) {
                $millions = floor($number / 1000000);
                $words .= numberToWords($millions, false) . ' million ';
                $number %= 1000000;
            }
            
            if ($number >= 1000) {
                $thousands = floor($number / 1000);
                $words .= numberToWords($thousands, false) . ' thousand ';
                $number %= 1000;
            }
            
            if ($number >= 100) {
                $hundreds = floor($number / 100);
                $words .= $ones[$hundreds] . ' hundred ';
                $number %= 100;
            }
            
            if ($number >= 20) {
                $tensDigit = floor($number / 10);
                $onesDigit = $number % 10;
                $words .= $tens[$tensDigit];
                if ($onesDigit > 0) {
                    $words .= '-' . $ones[$onesDigit];
                }
            } elseif ($number > 0) {
                $words .= $ones[$number];
            }
            
            $result = trim($words);
            return $addCurrency ? $result . ' naira only' : $result;
        }
        
        $totalInWords = ucwords(numberToWords($total));
    @endphp

    <table class="expense-table">
        <tr>
            <th>Expenses Per Day</th>
            <th>Transportation<br>/Fuel</th>
            <th>Accommodation</th>
            <th>Feeding/<br>Outstation</th>
            <th>Local<br>Transportation</th>
            <th>Air/Road/Train<br>Fare</th>
        </tr>
        <tr>
            <td class="expense-label">Amount</td>
            <td class="expense-amount">₦{{ number_format($transportation, 2) }}</td>
            <td class="expense-amount">₦{{ number_format($accommodation, 2) }}</td>
            <td class="expense-amount">₦{{ number_format($feeding, 2) }}</td>
            <td class="expense-amount">₦{{ number_format($localTransport, 2) }}</td>
            <td class="expense-amount">₦0.00</td>
        </tr>
        <tr>
            <td class="expense-label">Total Amount</td>
            <td colspan="4" class="expense-label"></td>
            <td class="total-amount">₦{{ number_format($total, 2) }}</td>
        </tr>
        <tr>
            <td class="amount-words-row">Amount in Words</td>
            <td colspan="5" class="amount-words-row" style="text-align: left; padding: 10px;">{{ $totalInWords }}</td>
        </tr>
    </table>

    <!-- Approval Flow -->
    <h3>Recommendation/Approval</h3>
    <table class="approval-table">
        <tr>
            @php
                $filteredSteps = $request->approvalSteps->reject(function($step) {
                    return str_contains(strtolower($step->step_name), 'admin department') || 
                           str_contains(strtolower($step->step_name), 'head office') ||
                           str_contains(strtolower($step->step_name), 'financial controller') ||
                           str_contains(strtolower($step->step_name), 'chief accountant') ||
                           str_contains(strtolower($step->step_name), 'senior accountant') ||
                           str_contains(strtolower($step->step_name), 'internal control');
                });
                
                // Find the Managing Director step and only show steps up to and including it
                $mdIndex = null;
                foreach($filteredSteps as $index => $step) {
                    if (str_contains(strtolower($step->step_name), 'managing director')) {
                        $mdIndex = $index;
                        break;
                    }
                }
                
                $displaySteps = $mdIndex !== null ? $filteredSteps->take($mdIndex + 1) : $filteredSteps->take(6);
            @endphp
            
            @foreach($displaySteps as $step)
                <th>{{ $step->step_name }}</th>
            @endforeach
        </tr>
        <tr>
            @foreach($displaySteps as $step)
                @php
                    $stepKey = strtolower(str_replace(' ', '_', $step->step_name));
                    $isCA = str_contains(strtolower($step->step_name), 'chief accountant');
                    $isFC = str_contains(strtolower($step->step_name), 'financial controller');
                    $isAudit = str_contains(strtolower($step->step_name), 'audit');
                    $isED = str_contains(strtolower($step->step_name), 'executive director');
                    $isMD = str_contains(strtolower($step->step_name), 'managing director');
                    
                    // Check if this step has a signature from the approver
                    $stepSignature = null;
                    if ($step->status === 'approved' && $step->approvedBy && $step->approvedBy->signature) {
                        $stepSignature = $step->approvedBy->signature;
                    }
                @endphp
                <td class="{{ ($isCA && $step->status === 'approved') ? 'ca-approved' : '' }}">
                    <div class="signature-container">
                        @if($step->status === 'approved')
                            @if($stepSignature && ($isAudit || $isMD || $isED || $isFC || $isCA))
                                {{-- Display signature for Audit, MD, ED, FC, CA --}}
                                <img src="{{ asset('storage/signatures/' . $stepSignature->signature_path) }}" 
                                     alt="Signature" 
                                     style="max-width: 80px; max-height: 35px; object-fit: contain; margin: 2px 0; border: none;">
                                @if($isMD)
                                    <div style="font-size: 8px; color: #28a745; font-weight: bold; margin-top: 2px; text-align: center; text-transform: uppercase; letter-spacing: 0.5px;">APPROVED</div>
                                @elseif($isED)
                                    <div style="font-size: 8px; color: #000000; font-weight: bold; margin-top: 2px; text-align: center; text-transform: uppercase; letter-spacing: 0.5px;">APPROVED</div>
                                @elseif($isAudit)
                                    <div style="font-size: 8px; color: #dc3545; font-weight: bold; margin-top: 2px; text-align: center; text-transform: uppercase; letter-spacing: 0.5px;">VERIFIED</div>
                                @else
                                    <div style="font-size: 8px; color: #007bff; font-weight: bold; margin-top: 2px; text-align: center; text-transform: uppercase; letter-spacing: 0.5px;">APPROVED</div>
                                @endif
                                @if($step->approved_at)
                                    <div class="date-text">{{ $step->approved_at->format('M d, Y') }}</div>
                                @endif
                            @else
                                {{-- Show regular approval status for other roles or if no signature --}}
                                <div class="approval-checkbox checked"></div>
                                @if($isCA)
                                    <div class="status-text approved-blue">PAID</div>
                                @elseif($isFC)
                                    <div class="status-text approved-blue">Approved</div>
                                @elseif($isAudit)
                                    <div class="status-text approved-red">Approved</div>
                                @elseif($isED)
                                    <div class="status-text approved-black">Approved</div>
                                @elseif($isMD)
                                    <div class="status-text approved">Approved</div>
                                @else
                                    <div class="status-text approved-blue">Approved</div>
                                @endif
                                @if($step->approved_at)
                                    <div class="date-text">{{ $step->approved_at->format('M d, Y') }}</div>
                                @endif
                            @endif
                        @elseif($step->status === 'rejected')
                            <div class="approval-checkbox denied"></div>
                            <div class="status-text denied">Denied</div>
                            @if($step->approved_at)
                                <div class="date-text">{{ $step->approved_at->format('M d, Y') }}</div>
                            @endif
                        @else
                            <div class="approval-checkbox"></div>
                            <div class="status-text pending">Pending</div>
                        @endif
                    </div>
                </td>
            @endforeach
        </tr>
    </table>

    @php
        $fcStep = $request->approvalSteps->filter(function($step) {
            return str_contains(strtolower($step->step_name), 'financial controller');
        })->first();
        
        $caStep = $request->approvalSteps->filter(function($step) {
            return str_contains(strtolower($step->step_name), 'chief accountant');
        })->first();
    @endphp

    <!-- Payment/Disbursement section -->
    <div class="payment-section">
        <table class="payment-table">
            <tr>
                <th colspan="2">Payment/Disbursement</th>
                <th>Financial Controller</th>
                <th>Chief Accountant</th>
            </tr>
            <tr>
                <td style="background-color: #e9f7ef; font-weight: bold; width: 20%;">Signature & Date</td>
                <td style="width: 20%;"></td>
                <td style="width: 30%;">
                    @if($fcStep && $fcStep->status === 'approved')
                        <strong style="color: #007bff;">Approved</strong><br>{{ $fcStep->approved_at->format('M d, Y') }}
                    @elseif($fcStep && $fcStep->status === 'rejected')
                        <strong>Denied</strong><br>{{ $fcStep->approved_at->format('M d, Y') }}
                    @else
                        Pending
                    @endif
                </td>
                <td style="width: 30%;">
                    @if($caStep && $caStep->status === 'approved')
                        <strong style="color: #007bff;">Approved</strong><br>{{ $caStep->approved_at->format('M d, Y') }}
                    @elseif($caStep && $caStep->status === 'rejected')
                        <strong>Denied</strong><br>{{ $caStep->approved_at->format('M d, Y') }}
                    @else
                        Pending
                    @endif
                </td>
            </tr>
            <tr>
                <td style="background-color: #e9f7ef; font-weight: bold;">Form Review Date:</td>
                <td colspan="3" style="font-weight: bold; font-size: 12px;">{{ $request->updated_at->format('F d, Y') }}</td>
            </tr>
        </table>
    </div>

    @if($isCompleted)
    <div class="status-box">
        <h4>✓ REQUEST PAID</h4>
        <p>Paid on {{ $lastApprovalStep->approved_at->format('F d, Y \a\t g:i A') }}</p>
    </div>
    @endif

    <!-- Footer -->
    <div class="footer">
        <div class="footer-text">A Property of Dornier Aviation Nigeria Limited</div>
    </div>
</body>
</html>