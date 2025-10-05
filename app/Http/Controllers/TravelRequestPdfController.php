<?php

namespace App\Http\Controllers;

use App\Models\Request as ModelsRequest;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class TravelRequestPdfController extends Controller
{
    public function generatePdf($id)
    {
        $requestDetail = ModelsRequest::with([
            'user.department',
            'user.subUnit', 
            'user.station',
            'requestable',
            'approvalSteps.approver',
            'approvalSteps.approvedBy'
        ])->findOrFail($id);

        // Ensure this is a travel request
        if ($requestDetail->type !== 'travel_request') {
            abort(404, 'Invalid request type');
        }

        $data = [
            'request' => $requestDetail,
            'travel' => $requestDetail->requestable,
            'user' => $requestDetail->user,
            'generatedAt' => now()->format('F j, Y \a\t g:i A'),
        ];

        $pdf = Pdf::loadView('pdf.travel-request', $data)
            ->setPaper('a4', 'portrait')
            ->setOptions([
                'defaultFont' => 'sans-serif',
                'isHtml5ParserEnabled' => true,
                'isRemoteEnabled' => true,
            ]);

        $filename = "travel-request-{$requestDetail->reference_code}.pdf";
        
        return $pdf->stream($filename);
    }

    public function downloadPdf($id)
    {
        $requestDetail = ModelsRequest::with([
            'user.department',
            'user.subUnit',
            'user.station', 
            'requestable',
            'approvalSteps.approver',
            'approvalSteps.approvedBy'
        ])->findOrFail($id);

        if ($requestDetail->type !== 'travel_request') {
            abort(404, 'Invalid request type');
        }

        $data = [
            'request' => $requestDetail,
            'travel' => $requestDetail->requestable,
            'user' => $requestDetail->user,
            'generatedAt' => now()->format('F j, Y \a\t g:i A'),
        ];

        $pdf = Pdf::loadView('pdf.travel-request', $data)
            ->setPaper('a4', 'portrait')
            ->setOptions([
                'defaultFont' => 'sans-serif',
                'isHtml5ParserEnabled' => true,
                'isRemoteEnabled' => true,
            ]);

        $filename = "travel-request-{$requestDetail->reference_code}.pdf";
        
        return $pdf->download($filename);
    }
}