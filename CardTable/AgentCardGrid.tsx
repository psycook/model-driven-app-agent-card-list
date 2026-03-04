import * as React from 'react';
import {
    Body1,
    Caption1,
    Card,
    Switch,
    FluentProvider,
    makeStyles,
    mergeClasses,
    Subtitle1,
    tokens,
    webLightTheme,
} from '@fluentui/react-components';

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type Column = ComponentFramework.PropertyHelper.DataSetApi.Column;
type EntityRecord = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;

// ─── Public props ─────────────────────────────────────────────────────────────

export interface IAgentCardGridProps {
    dataset: DataSet;
    allocatedWidth: number;
    hasMore: boolean;
    loadMore: () => void;
    getResource: (path: string) => Promise<string>;
}

// ─── Technology image mapping ─────────────────────────────────────────────────
// Choice values: 0=No Recommendation, 1=Agent Builder, 2=Copilot Studio, 3=AI Foundry

const TECH_IMAGE_PATHS: Record<number, string> = {
    0: 'images/NoRecommendation.svg',
    1: 'images/Copilot.svg',
    2: 'images/copilotstudio.svg',
    3: 'images/Azure.svg',
};

// ─── Badge colour mappings ────────────────────────────────────────────────────

type BadgeColor = 'brand' | 'danger' | 'important' | 'informative' | 'severe' | 'subtle' | 'success' | 'warning';

const STATUS_COLOR: Record<string, BadgeColor> = {
    'new':       'informative',
    'in review': 'warning',
    'declined':  'danger',
    'accepted':  'success',
};

const INTERACTION_COLOR: Record<string, BadgeColor> = {
    'conversational': 'brand',
    'autonomous':     'informative',
    'both':           'success',
};

const COMPLEXITY_COLOR: Record<string, BadgeColor> = {
    'faq':           'subtle',
    'knowledge':     'informative',
    'simple task':   'brand',
    'advanced task': 'warning',
    'unknown':       'subtle',
};

// ─── Pill component ───────────────────────────────────────────────────────────

const PILL_BG: Record<BadgeColor, string> = {
    brand:       '#0078D4',
    informative: '#0099BC',
    success:     '#107C10',
    warning:     '#986F0B',
    danger:      '#D13438',
    subtle:      '#0D7377',
    important:   '#B10E1E',
    severe:      '#D83B01',
};

const PILL_STYLE: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '100px',
    padding: '2px 9px',
    fontSize: '12px',
    fontWeight: 600,
    color: '#fff',
    lineHeight: '1.6',
    whiteSpace: 'nowrap',
};

const Pill: React.FC<{ color: BadgeColor; children: React.ReactNode }> = ({ color, children }) => (
    <span style={{ ...PILL_STYLE, backgroundColor: PILL_BG[color] ?? PILL_BG.subtle }}>
        {children}
    </span>
);

// ─── Styles ───────────────────────────────────────────────────────────────────

const useGridStyles = makeStyles({
    root: {
        height: '100%',
        overflowY: 'auto',
        backgroundColor: tokens.colorNeutralBackground3,
        paddingTop: tokens.spacingVerticalL,
        paddingBottom: tokens.spacingVerticalL,
        paddingLeft: tokens.spacingHorizontalL,
        paddingRight: tokens.spacingHorizontalL,
        boxSizing: 'border-box',
    },
    grid: {
        display: 'grid',
        gap: tokens.spacingHorizontalL,
        alignItems: 'stretch',
    },
    cols4: { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
    cols3: { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
    cols2: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
    cols1: { gridTemplateColumns: '1fr' },
    centered: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '200px',
    },
    loadMoreRow: {
        display: 'flex',
        justifyContent: 'center',
        paddingTop: tokens.spacingVerticalL,
    },
    loadMoreBtn: {
        paddingTop: tokens.spacingVerticalS,
        paddingBottom: tokens.spacingVerticalS,
        paddingLeft: tokens.spacingHorizontalL,
        paddingRight: tokens.spacingHorizontalL,
        borderRadius: tokens.borderRadiusMedium,
        border: `1px solid ${tokens.colorNeutralStroke1}`,
        backgroundColor: tokens.colorNeutralBackground1,
        color: tokens.colorNeutralForeground1,
        cursor: 'pointer',
        fontSize: tokens.fontSizeBase300,
        ':hover': { backgroundColor: tokens.colorNeutralBackground1Hover },
    },
});

const useCardStyles = makeStyles({
    card: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        boxSizing: 'border-box',
        overflow: 'hidden',
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow4,
        border: 'none',
        borderRadius: tokens.borderRadiusXLarge,
        ':hover': { boxShadow: tokens.shadow16 },
        ':focus-visible': { outlineOffset: '2px' },
    },
    // ── Header icon ───────────────────────────────────────────────────────────
    headerIcon: {
        width: '80px',
        height: '80px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    // ── Card body ─────────────────────────────────────────────────────────────
    body: {
        display: 'flex',
        flexDirection: 'column',
        flex: '1',
        paddingTop: tokens.spacingVerticalS,
        paddingLeft: tokens.spacingHorizontalM,
        paddingRight: tokens.spacingHorizontalM,
        paddingBottom: tokens.spacingVerticalM,
        gap: tokens.spacingVerticalS,
    },
    description: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,
        flex: '1',
        overflowY: 'auto',
        minHeight: '60px',
        maxHeight: '120px',
    },
    // ── Card header — clickable, opens the record ─────────────────────────────
    header: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalM,
        padding: tokens.spacingVerticalL,
        backgroundColor: tokens.colorNeutralBackground3,
        cursor: 'pointer',
        flexShrink: 0,
        ':hover': { backgroundColor: tokens.colorNeutralBackground3Hover },
    },
    headerMain: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalXXS,
        minWidth: 0,
        flex: '1',
    },
    headerSub: {
        color: tokens.colorNeutralForeground2,
    },
    tags: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: tokens.spacingHorizontalXS,
    },
    // ── Savings row ───────────────────────────────────────────────────────────
    savingsRow: {
        display: 'grid',
        gridTemplateColumns: '1fr 1px 1fr',
        gap: tokens.spacingHorizontalM,
        alignItems: 'start',
        paddingTop: tokens.spacingVerticalXS,
    },
    savingsDivider: {
        width: '1px',
        alignSelf: 'stretch',
        backgroundColor: tokens.colorNeutralStroke2,
    },
    savingItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalXXS,
    },
    savingLabel: {
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase100,
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
    },
    savingValue: {
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase300,
    },
    savingValueWithIcon: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalXS,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase300,
    },
    // ── Footer ────────────────────────────────────────────────────────────────
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
        paddingTop: tokens.spacingVerticalS,
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
    },
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

function findCol(columns: Column[], displayName: string): string | undefined {
    const lower = displayName.toLowerCase();
    return columns.find(c => (c.displayName ?? '').toLowerCase() === lower)?.name;
}

function getFormatted(record: EntityRecord, colName?: string): string {
    if (!colName) return '';
    try { return record.getFormattedValue(colName) ?? ''; }
    catch { return ''; }
}

function getRawValue(record: EntityRecord, colName?: string): unknown {
    if (!colName) return null;
    try { return record.getValue(colName); }
    catch { return null; }
}


function formatMinutes(raw: string): string {
    const n = Math.round(parseFloat(raw.replace(/[^0-9.-]/g, '')));
    if (isNaN(n) || raw === '') return '—';
    const d = Math.floor(n / 1440);
    const h = Math.floor((n % 1440) / 60);
    const m = n % 60;
    if (d > 0) return `${d}d ${h}h ${m}m`;
    if (h > 0) return m > 0 ? `${h}h ${m}m` : `${h}h`;
    return `${m}m`;
}

const GBP_FORMAT = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

function formatGbp(raw: string): string {
    const n = parseFloat(raw.replace(/[^0-9.-]/g, ''));
    if (isNaN(n)) return raw || '—';
    return GBP_FORMAT.format(n);
}

// ─── Column map type ──────────────────────────────────────────────────────────

interface IColMap {
    name?: string;
    description?: string;
    lineOfBusiness?: string;
    interactionType?: string;
    userCount?: string;
    annualCostSaving?: string;
    annualTimeSaving?: string;
    taskComplexity?: string;
    agentStatus?: string;
    submittedBy?: string;
    image?: string;
    recommendTechnology?: string;
}

// ─── Clock icon (inline SVG — no extra package needed) ───────────────────────

const ClockIcon: React.FC = () => (
    <svg
        width="13" height="13" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true"
        style={{ display: 'block', flexShrink: 0 }}
    >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

// ─── AgentCard ────────────────────────────────────────────────────────────────

interface IAgentCardProps {
    record: EntityRecord;
    colMap: IColMap;
    onOpen: (record: EntityRecord) => void;
    isSelected: boolean;
    onToggleSelect: () => void;
    techImages: Record<number, string>;
}

const AgentCard: React.FC<IAgentCardProps> = ({ record, colMap, onOpen, isSelected, onToggleSelect, techImages }) => {
    const s = useCardStyles();

    const name            = getFormatted(record, colMap.name);
    const description     = getFormatted(record, colMap.description);
    const lineOfBusiness  = getFormatted(record, colMap.lineOfBusiness);
    const interactionType = getFormatted(record, colMap.interactionType);
    const userCount       = getFormatted(record, colMap.userCount);
    const annualCost      = getFormatted(record, colMap.annualCostSaving);
    const annualTimeRaw   = getFormatted(record, colMap.annualTimeSaving);
    const taskComplexity  = getFormatted(record, colMap.taskComplexity);
    const agentStatus     = getFormatted(record, colMap.agentStatus);
    const submittedBy     = getFormatted(record, colMap.submittedBy);

    const techRaw       = getRawValue(record, colMap.recommendTechnology);
    const techFormatted = getFormatted(record, colMap.recommendTechnology).toLowerCase();
    let techValue = 0;
    if (typeof techRaw === 'number') {
        techValue = techRaw;
    } else if (techRaw != null && typeof (techRaw as { Value?: number }).Value === 'number') {
        techValue = (techRaw as { Value: number }).Value;
    } else if (typeof techRaw === 'string' && techRaw !== '') {
        const n = parseInt(techRaw, 10);
        if (!isNaN(n)) techValue = n;
    } else if (techFormatted.includes('studio')) {
        techValue = 2;
    } else if (techFormatted.includes('foundry') || techFormatted.includes('azure')) {
        techValue = 3;
    } else if (techFormatted.includes('builder') || techFormatted.includes('m365')) {
        techValue = 1;
    }
    const techImage = techImages[techValue] ?? null;

    const statusColor: BadgeColor  = STATUS_COLOR[agentStatus.toLowerCase()] ?? 'subtle';
    const interColor: BadgeColor   = INTERACTION_COLOR[interactionType.toLowerCase()] ?? 'subtle';
    const complexColor: BadgeColor = COMPLEXITY_COLOR[taskComplexity.toLowerCase()] ?? 'subtle';

    return (
        <Card className={s.card}>
            {/* ── Header: clickable, grey bg — icon + name/LOB ── */}
            <div
                className={s.header}
                role="button"
                tabIndex={0}
                onClick={() => onOpen(record)}
                onKeyDown={e => e.key === 'Enter' && onOpen(record)}
            >
                <div className={s.headerIcon}>
                    {techImage && <img src={techImage} alt="" style={{ width: '80px', height: '80px', objectFit: 'contain' }} />}
                </div>
                <div className={s.headerMain}>
                    <Subtitle1>{name || 'Unnamed Agent'}</Subtitle1>
                    {lineOfBusiness && <Caption1 className={s.headerSub}>{lineOfBusiness}</Caption1>}
                </div>
            </div>

            <div className={s.body}>
                {/* Classification badges — status first */}
                <div className={s.tags}>
                    {agentStatus && <Pill color={statusColor}>{agentStatus}</Pill>}
                    {interactionType && (
                        <Pill color={interColor}>{interactionType}</Pill>
                    )}
                    {taskComplexity && (
                        <Pill color={complexColor}>{taskComplexity}</Pill>
                    )}
                    {userCount && (
                        <Pill color="subtle">{Math.round(parseFloat(userCount))} users</Pill>
                    )}
                </div>

                {/* Description — scrollable when text is long */}
                <Body1 className={s.description}>{description || '—'}</Body1>

                {/* Annual savings — clean two-column, no box */}
                <div className={s.savingsRow}>
                    <div className={s.savingItem}>
                        <Caption1 className={s.savingLabel}>Est Annual Cost Saving</Caption1>
                        <span className={s.savingValue}>{formatGbp(annualCost)}</span>
                    </div>
                    <div className={s.savingsDivider} />
                    <div className={s.savingItem}>
                        <Caption1 className={s.savingLabel}>Est Annual Time Saving</Caption1>
                        <div className={s.savingValueWithIcon}>
                            <ClockIcon />
                            <span>{formatMinutes(annualTimeRaw)}</span>
                        </div>
                    </div>
                </div>

                {/* Footer — submitted by + multi-select toggle */}
                <div className={s.footer}>
                    <span>{submittedBy ? `Submitted by ${submittedBy}` : ''}</span>
                    <Switch
                        checked={isSelected}
                        onChange={() => onToggleSelect()}
                        aria-label="Select record"
                    />
                </div>
            </div>
        </Card>
    );
};

// ─── AgentCardGrid ────────────────────────────────────────────────────────────

export const AgentCardGrid: React.FC<IAgentCardGridProps> = ({
    dataset,
    allocatedWidth,
    hasMore,
    loadMore,
    getResource,
}) => {
    const s = useGridStyles();
    const [selectedIds, setSelectedIds] = React.useState<ReadonlySet<string>>(new Set());
    const [techImages, setTechImages] = React.useState<Record<number, string>>({});

    React.useEffect(() => {
        let cancelled = false;
        void (async () => {
            const result: Record<number, string> = {};
            for (const [value, path] of Object.entries(TECH_IMAGE_PATHS)) {
                try {
                    const data = await getResource(path);
                    result[Number(value)] = `data:image/svg+xml;base64,${data}`;
                } catch { /* resource not available, skip */ }
            }
            if (!cancelled) setTechImages(result);
        })();
        return () => { cancelled = true; };
    }, []);

    if (!dataset || dataset.loading) {
        return (
            <FluentProvider theme={webLightTheme}>
                <div className={s.root}>
                    <div className={s.centered}><Body1>Loading agent requirements…</Body1></div>
                </div>
            </FluentProvider>
        );
    }

    const colMap: IColMap = {
        name:             'cr5d6_name',
        description:      'cr5d6_description',
        lineOfBusiness:   'cr5d6_line_of_business',
        interactionType:  'cr5d6_interaction_type',
        userCount:        'cr5d6_user_count',
        annualCostSaving:      'cr5d6_estimatedannualcostsaving',
        annualTimeSaving:      'cr5d6_estimatedannualminutessaved',
        taskComplexity:        'cr5d6_task_complexity',
        agentStatus:           'cr5d6_agent_status',
        submittedBy:           'cr5d6_submitted_by',
        image:                 findCol(dataset.columns, 'Image'),
        recommendTechnology:   'cr5d6_recommend_technology',
    };

    const handleToggleSelect = (id: string) => {
        setSelectedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            dataset.setSelectedRecordIds([...next]);
            return next;
        });
    };

    const { sortedRecordIds, records } = dataset;

    if (sortedRecordIds.length === 0) {
        return (
            <FluentProvider theme={webLightTheme}>
                <div className={s.root}>
                    <div className={s.centered}><Body1>No agent requirements found.</Body1></div>
                </div>
            </FluentProvider>
        );
    }

    const effectiveWidth = allocatedWidth > 0 ? allocatedWidth : 9999;
    const numCols =
        effectiveWidth >= 1200 ? 4
        : effectiveWidth >= 900  ? 3
        : effectiveWidth >= 600  ? 2
        : 1;

    const colClass =
        numCols === 4 ? s.cols4
        : numCols === 3 ? s.cols3
        : numCols === 2 ? s.cols2
        : s.cols1;

    return (
        <FluentProvider theme={webLightTheme}>
            <div className={s.root}>
                <div className={mergeClasses(s.grid, colClass)}>
                    {sortedRecordIds.map(id => (
                        <AgentCard
                            key={id}
                            record={records[id]}
                            colMap={colMap}
                            onOpen={(rec) => dataset.openDatasetItem(rec.getNamedReference())}
                            isSelected={selectedIds.has(id)}
                            onToggleSelect={() => handleToggleSelect(id)}
                            techImages={techImages}
                        />
                    ))}
                </div>

                {hasMore && (
                    <div className={s.loadMoreRow}>
                        <button className={s.loadMoreBtn} onClick={loadMore}>Load more</button>
                    </div>
                )}
            </div>
        </FluentProvider>
    );
};
