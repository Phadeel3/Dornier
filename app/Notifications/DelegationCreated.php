<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class DelegationCreated extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public Delegation $delegation)
    {
        //
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('You have been delegated a task')
            ->line("{$this->delegation->delegator->name} has delegated responsibilities to you.")
            ->line('Start: ' . optional($this->delegation->starts_at)->toDayDateTimeString())
            ->line('End: ' . optional($this->delegation->ends_at)->toDayDateTimeString())
            ->action('View Delegations', url('/delegations'))
            ->line('You can now act on their behalf.');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'delegation_id' => $this->delegation->id,
            'delegator_name' => $this->delegation->delegator->name,
            'starts_at' => $this->delegation->starts_at,
            'ends_at' => $this->delegation->ends_at,
        ];
    }
}
