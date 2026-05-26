export const INITIAL_REPORTS = {
  Config: {
    "017-018": {
      from: "017",
      to: "018",
      date: "2026-05-26",
      issue: "ONVP-802",
      issueStatus: "closed",
      author: "ritik.raj",
      filesChanged: 3,
      changesets: 2,
      component: "Config",
      buildTag: "etg-config-unitedstates-rel-25oh0005",
      diff: {
        title: "Virtual PIT Blackjack — Auto RNG Restricted Mode fix",
        changes: [
          {
            type: "modified",
            label: "blackjack.json",
            val: "double_down_min_total updated: 2 → 4 across 22 restricted paytable entries (all paytables with Double Down on Ace disabled)"
          },
          {
            type: "added",
            label: "db_init_config.json",
            val: "10 new wager categories added: Paytable-17 through Paytable-26 (IDs 199–208), with RTPs ranging 97.85%–99.57%"
          },
          {
            type: "fixed",
            label: "GameTableService.cs",
            val: "Added: defaultGameTable.PayTable = request.GameTable.RestrictedPaytableCb.SelectedItem.Value — ensures selected restricted paytable saves correctly via Admin Console wizard"
          }
        ],
        files: [
          "overrides/market_policy/restricted_gameTable/blackjack.json",
          "overrides/db_config/db_init_config.json",
          "AdminConsoleApi/Services/Configuration/GameTable/GameTableService.cs"
        ]
      },
      impact: [
        {
          comp: "ETS (Server)",
          level: "HIGH",
          color: "red",
          desc: "db_init_config.json populates wager tables on ETS init. New paytable entries (Paytable-17 to 26) only apply on fresh install or re-initialization. Existing installs need a DB migration to pick up the new entries."
        },
        {
          comp: "Admin Console",
          level: "HIGH",
          color: "red",
          desc: "GameTableService.cs fix ensures the restricted paytable selection from the Game Table Wizard now saves correctly. Records saved before this fix may have an empty/incorrect paytable value and need to be re-saved."
        },
        {
          comp: "EGM (Player Terminal)",
          level: "MEDIUM",
          color: "warn",
          desc: "Double Down rule change (min total 2→4) propagates from ETS config to EGM gameplay. A config cache refresh or EGM restart may be needed for the new rule to take effect."
        },
        {
          comp: "Dealer Terminal",
          level: "MEDIUM",
          color: "warn",
          desc: "Double Down button enable/disable state may be affected. Verify the Dealer Terminal correctly reflects the new minimum hand total of 4 on restricted paytables."
        },
        {
          comp: "Central Display",
          level: "LOW",
          color: "blue",
          desc: "No direct config change. Regression check recommended if CD displays paytable or RTP information for active games."
        }
      ],
      testCases: [
        {
          id: "TC-001",
          title: "Virtual PIT BJ subtype visible in Admin Console (Restricted Mode)",
          priority: "Critical",
          comp: "Admin Console + ETS",
          precond: "ETS installed in Auto RNG Restricted Mode with Drop 018 config. Admin Console accessible.",
          steps: "1. Log into Admin Console\n2. Navigate to Game Configuration → Game Table\n3. Search / filter for game type: Virtual PIT Blackjack\n4. Verify subtype 'Virtual PIT Blackjack' appears in the subtype list",
          expected: "Virtual PIT Blackjack subtype is visible and selectable without any manual DB intervention.",
          status: "pending"
        },
        {
          id: "TC-002",
          title: "Game Table Wizard: restricted paytable selection saves correctly",
          priority: "Critical",
          comp: "Admin Console",
          precond: "Admin Console running Drop 018 API. Virtual PIT Blackjack game table accessible in wizard.",
          steps: "1. Open Game Table Wizard in Admin Console\n2. Navigate to paytable selection step\n3. Select a Restricted Paytable (e.g. Paytable-17) from the dropdown\n4. Complete and save the wizard\n5. Re-open the saved game table config\n6. Check the paytable field value",
          expected: "Paytable field shows the selected value (e.g. Paytable-17) after save — not empty or null.",
          status: "pending"
        },
        {
          id: "TC-003",
          title: "Wager categories Paytable-17 to Paytable-26 present in ETS DB",
          priority: "High",
          comp: "ETS Database",
          precond: "Fresh ETS install with Drop 018 config or re-initialization run. DB access available.",
          steps: "1. After ETS init, query the WagerCategory table\n2. Check for IDs 199–208\n3. Validate each entry: WagerCategory name, RTP, RestrictedPayTableID, WagerType=1, Weight=1",
          expected: "All 10 entries present: IDs 199–208, Paytable-17 to Paytable-26, RTPs: 99.57, 98.36, 99.37, 98.18, 97.85, 99.57, 98.36, 99.37, 98.18, 97.85.",
          status: "pending"
        },
        {
          id: "TC-004",
          title: "Double Down blocked below hand total 4 on restricted paytables (EGM)",
          priority: "Critical",
          comp: "EGM + ETS",
          precond: "EGM connected to ETS Drop 018. Restricted paytable active with Double Down on Ace disabled.",
          steps: "1. Start a Blackjack hand on the EGM with a restricted paytable\n2. Attempt Double Down when hand total < 4 (e.g. total = 2 or 3)\n3. Verify Double Down is not available / action disabled\n4. Play to a hand total of 4 or more\n5. Verify Double Down is now available / enabled",
          expected: "Double Down enabled only at hand total ≥ 4. Blocked at 2 or 3.",
          status: "pending"
        },
        {
          id: "TC-005",
          title: "Double Down minimum unchanged on standard (non-restricted) paytables",
          priority: "High",
          comp: "EGM + ETS",
          precond: "EGM running a standard (non-restricted) paytable.",
          steps: "1. Launch Blackjack with a standard paytable\n2. Verify Double Down follows standard paytable rules\n3. Confirm threshold of 4 does NOT apply to non-restricted paytables",
          expected: "Standard paytable Double Down behavior unchanged — no regression introduced by this change.",
          status: "pending"
        },
        {
          id: "TC-006",
          title: "Dealer Terminal: Double Down button state reflects new minimum",
          priority: "Medium",
          comp: "Dealer Terminal",
          precond: "Dealer Terminal connected to ETS Drop 018. Game running with restricted paytable.",
          steps: "1. Start a Blackjack hand on Dealer Terminal\n2. Observe Double Down button state when player hand total < 4\n3. Observe button state when player hand total ≥ 4",
          expected: "Double Down button disabled below 4, correctly enabled at 4+ for restricted paytables.",
          status: "pending"
        },
        {
          id: "TC-007",
          title: "Upgrade path: wager categories present after 017 → 018 upgrade",
          priority: "High",
          comp: "ETS",
          precond: "ETS previously installed with Drop 017. Upgrade to Drop 018 applied.",
          steps: "1. After upgrading to Drop 018, check if DB migration or re-init was triggered\n2. Query WagerCategory table for IDs 199–208\n3. If entries missing, follow migration procedure and recheck",
          expected: "IDs 199–208 present after upgrade. Clear migration path documented if manual steps needed.",
          status: "pending"
        },
        {
          id: "TC-008",
          title: "Central Display: regression check during active Blackjack game",
          priority: "Low",
          comp: "Central Display",
          precond: "Central Display connected and showing live game data. Virtual PIT Blackjack game active.",
          steps: "1. Launch a Virtual PIT Blackjack game session\n2. Observe Central Display for correct game data\n3. Verify no blank fields, display errors, or incorrect paytable labels",
          expected: "Central Display renders all game data correctly. No regressions observed.",
          status: "pending"
        },
        {
          id: "TC-009",
          title: "End-to-end: full Restricted Mode setup and gameplay verification",
          priority: "Critical",
          comp: "Full Stack",
          precond: "Fresh ETS install in Auto RNG Restricted Mode with Drop 018 config.",
          steps: "1. Install ETS Drop 018 in Auto RNG Restricted Mode\n2. Verify Virtual PIT BJ subtype in Admin Console (TC-001)\n3. Create game table via wizard using Paytable-17, save (TC-002)\n4. Assign EGM to the game table\n5. Launch game on Dealer Terminal\n6. Play hand on EGM — verify Double Down restricted to total ≥ 4 (TC-004)\n7. Verify Central Display shows correct data (TC-008)",
          expected: "Full workflow operates correctly end-to-end in Restricted Mode. All individual checks pass.",
          status: "pending"
        }
      ]
    }
  },
  Server: {},
  Reports: {},
  DealerTerminal: {},
  CentralDisplay: {}
};

export const COMPONENTS = [
  { key: "Config", label: "Config", icon: "ti-settings" },
  { key: "Server", label: "Server", icon: "ti-server" },
  { key: "Reports", label: "Reports", icon: "ti-report" },
  { key: "DealerTerminal", label: "Dealer Terminal", icon: "ti-device-desktop" },
  { key: "CentralDisplay", label: "Central Display", icon: "ti-device-tv" }
];
