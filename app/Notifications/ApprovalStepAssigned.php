<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\ApprovalStep;

class ApprovalStepAssigned extends Notification
{
    use Queueable;

    protected $step;

    /**
     * Create a new notification instance.
     */
    public function __construct(ApprovalStep $step)
    {
        $this->step = $step;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Approval Required: ' . $this->step->step_name)
            ->greeting('Hello ' . $notifiable->name)
            ->line("You have been assigned as approver for request {$this->step->request->reference_code}.")
            ->action('View Request', url("/requests/{$this->step->request->id}"))
            ->line('Please review and take action.');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'request_id'   => $this->step->request->id,
            'reference'    => $this->step->request->reference_code,
            'step_name'    => $this->step->step_name,
            'status'       => $this->step->status,
            "actor_id" => $this->step->request->user_id,
            "actor_name" => $this->step->request->user->name,
            "actor_email" => $this->step->request->user->email,
            "message" => "Submitted a request that requires your approval."
        ];
    }
}
