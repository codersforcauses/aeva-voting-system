from datetime import timedelta

from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.test import TestCase
from django.utils import timezone

from .models import Election, CommitteePosition


class ElectionModelTests(TestCase):
    def setUp(self):
        self.scheduled_at = timezone.now()

        self.election = Election.objects.create(
            title="AGM 2027",
            scheduled_at=self.scheduled_at,
        )

    def test_str_returns_title(self):
        self.assertEqual(str(self.election), "AGM 2027")

    def test_defaults(self):
        self.assertEqual(self.election.status, Election.Status.DRAFT)
        self.assertIsNone(self.election.opened_at)
        self.assertIsNone(self.election.closed_at)
        self.assertIsNone(self.election.quorum_required)

    def test_opened_at_without_closed_at(self):
        self.election.opened_at = self.scheduled_at
        self.election.save()

        self.election.refresh_from_db()

        self.assertEqual(
            self.election.opened_at,
            self.scheduled_at
        )
        self.assertIsNone(self.election.closed_at)

    def test_valid_closing_time(self):
        self.election.opened_at = self.scheduled_at
        self.election.closed_at = self.scheduled_at + timedelta(hours=1)
        self.election.save()

        self.election.refresh_from_db()

        self.assertGreater(
            self.election.closed_at,
            self.election.opened_at,
        )

    def test_closed_at_requires_opened_at(self):
        self.election.closed_at = self.scheduled_at

        with self.assertRaises(IntegrityError), transaction.atomic():
            self.election.save()

    def test_closed_at_before_opened_at(self):
        self.election.opened_at = self.scheduled_at
        self.election.closed_at = (
            self.scheduled_at - timedelta(hours=1)
        )

        with self.assertRaises(IntegrityError), transaction.atomic():
            self.election.save()

    def test_closed_at_equal_to_opened_at(self):
        self.election.opened_at = self.scheduled_at
        self.election.closed_at = self.scheduled_at

        with self.assertRaises(IntegrityError), transaction.atomic():
            self.election.save()

    def test_invalid_status_fails_validation(self):
        self.election.status = "invalid"

        with self.assertRaises(ValidationError):
            self.election.full_clean()

    def test_invalid_status_rejected_by_database(self):
        self.election.status = "invalid"

        with self.assertRaises(IntegrityError), transaction.atomic():
            self.election.save()


class CommitteePositionModelTests(TestCase):
    def setUp(self):
        self.position = CommitteePosition.objects.create(
            code="CHAIR",
            name="Chair",
        )

    def test_str_returns_name(self):
        self.assertEqual(str(self.position), "Chair")

    def test_code_unique(self):
        with self.assertRaises(IntegrityError), transaction.atomic():
            CommitteePosition.objects.create(
                code="CHAIR",
                name="Other Position",
            )

    def test_name_unique(self):
        with self.assertRaises(IntegrityError), transaction.atomic():
            CommitteePosition.objects.create(
                code="OTHER",
                name="Chair",
            )
