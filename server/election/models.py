from django.db import models


class Election(models.Model):
    # TODO: Confirm election statuses and lifecycle rules
    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        OPEN = "open", "Open"
        CLOSED = "closed", "Closed"
        PUBLISHED = "published", "Published"

    title = models.CharField(max_length=200)
    scheduled_at = models.DateTimeField()

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT,
    )

    opened_at = models.DateTimeField(null=True, blank=True)
    closed_at = models.DateTimeField(null=True, blank=True)
    # Minimum numerical attendance threshold for quorum
    # TODO: Confirm quorum calculation, including rounding
    # TODO: Implement quorum validation involving director attendance
    # and proxy representation
    quorum_required = models.PositiveIntegerField(null=True, blank=True)

    class Meta:
        db_table = "election"

        constraints = [
            models.CheckConstraint(
                condition=(
                    # Allow elections that have not yet closed
                    models.Q(closed_at__isnull=True)
                    | (
                        # Require opened_at is not null if closed_at is set
                        models.Q(opened_at__isnull=False)
                        # Ensure that closed_at is after opened_at
                        & models.Q(closed_at__gt=models.F("opened_at"))
                    )
                ),
                name="election_valid_closing_time",
            ),

            models.CheckConstraint(
                condition=models.Q(
                    status__in=["draft", "open", "closed", "published"]
                ),
                name="election_status_valid",
            ),
        ]

    # TODO: Validate timestamp consistency with election status.
    # TODO: Implement and enforce valid election status transitions

    def __str__(self):
        return self.title


class CommitteePosition(models.Model):
    code = models.CharField(max_length=30, unique=True)
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        db_table = "committee_position"

    def __str__(self):
        return self.name


class ElectionPosition(models.Model):
    # TODO: Confirm whether sub-branches require a separate level
    # or hierarchical branch support
    class Level(models.TextChoices):
        NATIONAL = "national", "National"
        BRANCH = "branch", "Branch"

    # TODO: Confirm whether branch positions can be voted on
    # by all eligible members or only members of that branch
    class Electorate(models.TextChoices):
        ALL_MEMBERS = "all_members", "All Members"
        BRANCH_MEMBERS = "branch_members", "Branch Members"

    election = models.ForeignKey(
        Election,
        on_delete=models.PROTECT,
        related_name="positions",
    )

    # Reusable committee role
    committee_position = models.ForeignKey(
         CommitteePosition,
         on_delete=models.PROTECT,
         related_name="election_positions",
    )

    # Organisational level of the position
    level = models.CharField(
        max_length=20,
        choices=Level.choices,
    )

    # Branch associated with the position
    branch = models.ForeignKey(
        "members.Branch",
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="election_positions",
    )

    # Optional position-specific display label
    label = models.CharField(
        max_length=150,
        blank=True,
        default="",
    )

    # Group of members eligible to vote
    electorate = models.CharField(
        max_length=20,
        choices=Electorate.choices,
    )

    # Number of candidates that can be elected
    seats_available = models.PositiveIntegerField(default=1)

    # Display sequence within the election
    display_order = models.PositiveIntegerField()

    class Meta:
        db_table = "election_position"
        ordering = ["display_order", "id"]

        constraints = [
            # Each contested position must have at least one seat
            models.CheckConstraint(
                condition=models.Q(seats_available__gt=0),
                name="election_position_positive_seats",
            ),

            # National positions have no branch
            # Branch positions must have an associated branch
            models.CheckConstraint(
                condition=(
                    models.Q(level="national", branch__isnull=True)
                    | models.Q(level="branch", branch__isnull=False)
                ),
                name="election_position_level_branch_consistency",
            ),

            # Ensure electorate has a valid value
            models.CheckConstraint(
                condition=models.Q(
                    electorate__in=["all_members", "branch_members"]
                ),
                name="election_position_electorate_valid",
            ),

            # National positions must be open to all eligible members
            models.CheckConstraint(
                condition=(
                    models.Q(
                        level="national",
                        electorate="all_members",
                    )
                    | models.Q(level="branch")
                ),
                name="election_position_valid_level_electorate",
            ),

            # The same seat cannot be listed twice in one election
            # NULL branch (national) must count as equal, or duplicates slip through
            models.UniqueConstraint(
                fields=["election", "level", "committee_position", "branch", "label"],
                nulls_distinct=False,
                name="election_position_unique_seat",
                violation_error_message="This position already exists in this election.",
            ),
        ]

    # TODO: Confirm electorate restrictions for branch positions

    # TODO: Confirm whether electorate scope requires a separate
    # branch reference

    # TODO: Confirm whether functional responsibilities are elected
    # separately or assigned after the election

    # TODO: Confirm whether multiple separately contested positions
    # of the same committee role are allowed within an election
    # and organisational unit

    def __str__(self):
        return self.label or self.committee_position.name
