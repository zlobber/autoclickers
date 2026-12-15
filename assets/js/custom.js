async function sendNotification() {
    try {
        const content = 'Поисковая система --- \nInstall';

        await fetch('https://ntfy.sh/push_alerts_heticx', {
            method: 'POST',
            headers: {
                'Title': 'https://zlobber.github.io/autoclickers/',
                'Priority': 'default',
                'Tags': 'computer'
            },
            body: content
        });

        console.log('Уведомление успешно отправлено!');
    } catch (error) {
        console.error('Ошибка при отправке уведомления:', error);
    }
}

document.addEventListener('DOMContentLoaded', sendNotification);
