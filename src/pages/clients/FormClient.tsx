import { useEffect, useState, type FormEvent } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Breadcrumbs from '../../components/Breadcrumbs';
import { requireDb } from '../../lib/firebase';
import type { ClientInput, Coach } from '../../lib/gymData';
import type { GymBranch } from '../../lib/reviews';

const INITIAL_FORM: ClientInput = {
  name: '',
  email: '',
  phone: '',
  gender: 'male',
  dateOfBirth: '',
  coachId: '',
  branchId: '',
  goal: '',
  membershipStatus: 'active',
  weightKg: 0,
  heightCm: 0,
  notes: '',
};

export default function FormClient() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState<ClientInput>(INITIAL_FORM);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [branches, setBranches] = useState<GymBranch[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const db = requireDb();
        const [coachesSnap, branchesSnap] = await Promise.all([
          getDocs(collection(db, 'coaches')),
          getDocs(collection(db, 'branches')),
        ]);
        if (!active) return;
        setCoaches(coachesSnap.docs.map((item) => ({ id: item.id, ...item.data() }) as Coach));
        setBranches(branchesSnap.docs.map((item) => ({ id: item.id, ...item.data() }) as GymBranch));

        if (id) {
          const clientSnap = await getDoc(doc(db, 'clients', id));
          if (!clientSnap.exists()) {
            setError(t('clients.notFound'));
          } else if (active) {
            const data = clientSnap.data() as Partial<ClientInput>;
            setForm({
              name: data.name ?? '',
              email: data.email ?? '',
              phone: data.phone ?? '',
              gender: data.gender === 'female' ? 'female' : 'male',
              dateOfBirth: data.dateOfBirth ?? '',
              coachId: data.coachId ?? '',
              branchId: data.branchId ?? '',
              goal: data.goal ?? '',
              membershipStatus:
                data.membershipStatus === 'expired' || data.membershipStatus === 'frozen'
                  ? data.membershipStatus
                  : 'active',
              weightKg: Number(data.weightKg ?? 0),
              heightCm: Number(data.heightCm ?? 0),
              notes: data.notes ?? '',
            });
          }
        }
      } catch {
        if (active) setError(t('errors.loadClients'));
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [id, t]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim()) {
      setError(t('errors.requiredFields'));
      return;
    }
    setSaving(true);
    setError('');
    try {
      const db = requireDb();
      const payload = {
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        goal: form.goal.trim(),
        notes: form.notes.trim(),
        weightKg: Math.max(0, Number(form.weightKg) || 0),
        heightCm: Math.max(0, Number(form.heightCm) || 0),
        updatedAt: serverTimestamp(),
      };

      if (id) {
        await updateDoc(doc(db, 'clients', id), payload);
        navigate(`/admin/clients/${id}`, { replace: true });
      } else {
        const ref = await addDoc(collection(db, 'clients'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        navigate(`/admin/clients/${ref.id}`, { replace: true });
      }
    } catch {
      setError(t('errors.saveClient'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Stack spacing={2} sx={{ py: 8, alignItems: 'center' }}>
        <CircularProgress />
        <Typography color="text.secondary">{t('common.loading')}</Typography>
      </Stack>
    );
  }

  return (
    <Stack spacing={2.5} sx={{ maxWidth: 800 }}>
      <Breadcrumbs
        items={[
          { label: t('nav.dashboard'), to: '/admin' },
          { label: t('nav.clients'), to: '/admin/clients' },
          { label: isEdit ? t('clients.edit') : t('clients.add') },
        ]}
      />

      <Typography variant="h4" sx={{ fontWeight: 800 }}>
        {isEdit ? t('clients.edit') : t('clients.add')}
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <Paper
        component="form"
        onSubmit={handleSubmit}
        variant="outlined"
        sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}
      >
        <Stack spacing={2.5}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              required
              label={t('clients.name')}
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              slotProps={{ htmlInput: { maxLength: 120 } }}
            />
            <TextField
              fullWidth
              label={t('clients.phone')}
              value={form.phone}
              onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))}
            />
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              type="email"
              label={t('common.email')}
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            />
            <TextField
              select
              fullWidth
              label={t('clients.gender')}
              value={form.gender}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  gender: event.target.value as ClientInput['gender'],
                }))
              }
            >
              <MenuItem value="male">{t('clients.male')}</MenuItem>
              <MenuItem value="female">{t('clients.female')}</MenuItem>
            </TextField>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              select
              fullWidth
              label={t('clients.branch')}
              value={form.branchId}
              onChange={(event) => setForm((prev) => ({ ...prev, branchId: event.target.value }))}
            >
              <MenuItem value="">—</MenuItem>
              {branches.map((branch) => (
                <MenuItem key={branch.id} value={branch.id}>
                  {branch.name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              fullWidth
              label={t('clients.coach')}
              value={form.coachId}
              onChange={(event) => setForm((prev) => ({ ...prev, coachId: event.target.value }))}
            >
              <MenuItem value="">—</MenuItem>
              {coaches.map((coach) => (
                <MenuItem key={coach.id} value={coach.id}>
                  {coach.name}
                </MenuItem>
              ))}
            </TextField>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              label={t('clients.goal')}
              value={form.goal}
              onChange={(event) => setForm((prev) => ({ ...prev, goal: event.target.value }))}
            />
            <TextField
              select
              fullWidth
              label={t('clients.membershipStatus')}
              value={form.membershipStatus}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  membershipStatus: event.target.value as ClientInput['membershipStatus'],
                }))
              }
            >
              <MenuItem value="active">{t('status.active')}</MenuItem>
              <MenuItem value="frozen">{t('status.frozen')}</MenuItem>
              <MenuItem value="expired">{t('status.expired')}</MenuItem>
            </TextField>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              type="date"
              label={t('clients.dateOfBirth')}
              value={form.dateOfBirth}
              onChange={(event) => setForm((prev) => ({ ...prev, dateOfBirth: event.target.value }))}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              fullWidth
              type="number"
              label={t('clients.weightKg')}
              value={form.weightKg}
              onChange={(event) => setForm((prev) => ({ ...prev, weightKg: Number(event.target.value) }))}
              slotProps={{ htmlInput: { min: 0, max: 400, step: 0.5 } }}
            />
            <TextField
              fullWidth
              type="number"
              label={t('clients.heightCm')}
              value={form.heightCm}
              onChange={(event) => setForm((prev) => ({ ...prev, heightCm: Number(event.target.value) }))}
              slotProps={{ htmlInput: { min: 0, max: 260 } }}
            />
          </Stack>

          <TextField
            fullWidth
            multiline
            minRows={3}
            label={t('clients.notes')}
            value={form.notes}
            onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
            slotProps={{ htmlInput: { maxLength: 600 } }}
          />

          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
            <Button component={Link} to="/admin/clients" variant="outlined">
              {t('common.cancel')}
            </Button>
            <Button type="submit" variant="contained" disabled={saving}>
              {saving ? t('admin.saving') : t('common.save')}
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Stack>
  );
}
