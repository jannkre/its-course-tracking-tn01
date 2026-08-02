import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Trainer } from "@its/shared";
import { api, type TrainerInput } from "../../api";
import { buttonClass } from "../../components/ui";
import { de } from "../../i18n/de";

const inputClass =
  "w-full rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none";
const labelClass = "block text-sm font-medium text-ink";

export function AdminTrainersPage() {
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [expertise, setExpertise] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    data: trainers,
    isPending,
    error,
  } = useQuery({
    queryKey: ["trainers"],
    queryFn: api.trainers.list,
  });

  function resetForm() {
    setEditingId(null);
    setName("");
    setEmail("");
    setBio("");
    setExpertise("");
  }

  function startEdit(trainer: Trainer) {
    setEditingId(trainer.id);
    setName(trainer.name);
    setEmail(trainer.email);
    setBio(trainer.bio ?? "");
    setExpertise(trainer.expertise.join(", "));
    setErrorMessage(null);
  }

  const save = useMutation({
    mutationFn: (data: TrainerInput) =>
      editingId
        ? api.trainers.update(editingId, data)
        : api.trainers.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trainers"] });
      resetForm();
    },
    onError: (e: Error) => setErrorMessage(e.message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.trainers.remove(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: ["trainers"] });
      if (editingId === id) resetForm();
    },
    onError: (e: Error) => setErrorMessage(e.message),
  });

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    const trimmedBio = bio.trim();
    save.mutate({
      name,
      email,
      bio: trimmedBio === "" ? null : trimmedBio,
      expertise: expertise
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item !== ""),
    });
  }

  if (isPending) return <p className="text-ink-muted">{de.common.loading}</p>;
  if (error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}: {error.message}
      </p>
    );

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-ink">{de.admin.trainers}</h1>

      {errorMessage && (
        <p className="mb-4 rounded-xs bg-brand-red/10 px-3 py-2 text-sm text-brand-red">
          {errorMessage}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-xs border border-line bg-surface p-5"
      >
        <h2 className="text-sm font-semibold text-ink">
          {editingId ? de.admin.editTrainer : de.admin.newTrainer}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              {de.admin.fields.name}
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={`mt-1 ${inputClass}`}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              {de.admin.fields.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={`mt-1 ${inputClass}`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="expertise" className={labelClass}>
            {de.admin.fields.expertise}
          </label>
          <input
            id="expertise"
            type="text"
            value={expertise}
            onChange={(e) => setExpertise(e.target.value)}
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="bio" className={labelClass}>
            {de.admin.fields.bio}
          </label>
          <textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={save.isPending}
            className={buttonClass("primary")}
          >
            {save.isPending
              ? de.common.saving
              : editingId
                ? de.common.save
                : de.common.create}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className={buttonClass("outline")}
            >
              {de.common.cancel}
            </button>
          )}
        </div>
      </form>

      {trainers.length === 0 ? (
        <p className="text-ink-muted">{de.admin.emptyTrainers}</p>
      ) : (
        <div className="grid gap-3">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="rounded-xs border border-line bg-surface p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-ink">{trainer.name}</p>
                  <p className="text-sm text-ink-muted">{trainer.email}</p>
                  {trainer.expertise.length > 0 && (
                    <p className="mt-1 text-sm text-ink-muted">
                      {trainer.expertise.join(", ")}
                    </p>
                  )}
                  {trainer.bio && (
                    <p className="mt-2 text-sm text-ink-muted">{trainer.bio}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(trainer)}
                    className={buttonClass("outline", "px-3 py-1.5 text-xs")}
                  >
                    {de.common.edit}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(de.common.confirmDelete))
                        remove.mutate(trainer.id);
                    }}
                    disabled={remove.isPending}
                    className="rounded-xs border border-brand-red px-3 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red/10 disabled:opacity-50"
                  >
                    {de.common.delete}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
