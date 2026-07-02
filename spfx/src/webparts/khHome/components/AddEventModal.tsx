import * as React from 'react';
import { Modal } from '@ui/overlays/Modal';
import { Input } from '@ui/inputs/Input';
import { Button } from '@ui/inputs/Button';
import { createEvent, type ICreateEventInput } from '@services/data/EventsService';
import { logger } from '@services/integration/logger';
import type { IEvent } from '@models/IEvent';

export interface IAddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (event: IEvent) => void;
}

const EMPTY_FORM: ICreateEventInput = { title: '', eventDate: '', location: '', description: '', eventUrl: '' };

/**
 * FR-HOM-5: Owner+Member "Add Event" form (title/date/location/description/url).
 * Thumbnail upload is out of scope this pass — SharePoint attachment/image
 * upload is nontrivial and not part of this sprint; noted as a follow-up.
 */
export const AddEventModal: React.FC<IAddEventModalProps> = ({ isOpen, onClose, onCreated }) => {
  const [form, setForm] = React.useState<ICreateEventInput>(EMPTY_FORM);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | undefined>(undefined);

  const handleChange = (field: keyof ICreateEventInput) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault();
    if (!form.title || !form.eventDate) {
      setError('Title and date are required.');
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      // datetime-local inputs yield "YYYY-MM-DDTHH:mm" (no timezone/seconds) — normalize to ISO for KhEventDate.
      const created = await createEvent({ ...form, eventDate: new Date(form.eventDate).toISOString() });
      onCreated(created);
      setForm(EMPTY_FORM);
      onClose();
    } catch (err) {
      logger.error('AddEventModal', 'Failed to create event', err);
      setError('Could not save the event. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Event">
      <form onSubmit={handleSubmit} className="kh-flex kh-flex-col kh-gap-4">
        <Input label="Title" required value={form.title} onChange={handleChange('title')} />
        <Input label="Date & time" type="datetime-local" required value={form.eventDate} onChange={handleChange('eventDate')} />
        <Input label="Location" value={form.location} onChange={handleChange('location')} />
        <Input label="Description" value={form.description} onChange={handleChange('description')} />
        <Input label="Event URL" type="url" value={form.eventUrl} onChange={handleChange('eventUrl')} />

        {error ? (
          <p role="alert" className="kh-text-sm kh-text-magenta-500">
            {error}
          </p>
        ) : null}

        <div className="kh-flex kh-justify-end kh-gap-3">
          <Button type="button" variant="ghost" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save Event'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddEventModal;
