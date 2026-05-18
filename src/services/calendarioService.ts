import * as Calendar from 'expo-calendar';

export async function addQuestToCalendar(quest: any, location: any) {
  const { status } = await Calendar.requestCalendarPermissionsAsync();

  if (status !== 'granted') return;

  const calendars = await Calendar.getCalendarsAsync();
  const defaultCalendar = calendars.find(
    (c) => c.allowsModifications
  );

  if (!defaultCalendar) return;

  const eventId = await Calendar.createEventAsync(
    defaultCalendar.id,
    {
      title: `NPC: ${quest.title}`,
      startDate: new Date(),
      endDate: new Date(Date.now() + 60 * 60 * 1000),
      location: `${location.latitude}, ${location.longitude}`,
      notes: quest.description,
    }
  );

  return eventId;
}