'use client';

import { useId } from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { BroadcastIcon } from '@phosphor-icons/react/dist/csr/Broadcast';
import { ChatsCircleIcon } from '@phosphor-icons/react/dist/csr/ChatsCircle';
import { TrendUpIcon } from '@phosphor-icons/react/dist/csr/TrendUp';
import { UsersThreeIcon } from '@phosphor-icons/react/dist/csr/UsersThree';
import styles from '../../styles/project-inquiry.module.css';

const illustrationData = [59.09, 42.55, 49.69, 57.09, 69.21, 72.55, 39.65, 48.38, 59.1, 80.11, 78.04, 79.85, 89.26, 99.37, 129.1]
  .map((value, index) => ({ index, value }));

export default function InquiryGrowth() {
  const fillId = useId();
  return (
    <div className={styles.artwork} aria-hidden="true">
      <div className={`${styles.metricCard} ${styles.reachCard}`}>
        <div className={styles.supportHeading}><span>Portée</span><TrendUpIcon size={18} weight="bold" /></div>
        <BroadcastIcon className={styles.supportIcon} size={80} weight="duotone" />
      </div>
      <div className={`${styles.metricCard} ${styles.engagementCard}`}>
        <div className={styles.supportHeading}><span>Engagement</span></div>
        <ChatsCircleIcon className={styles.supportIcon} size={80} weight="duotone" />
      </div>
      <div className={`${styles.metricCard} ${styles.growthCard}`}>
        <div className={styles.metricHeader}><span>Votre audience</span><UsersThreeIcon size={24} weight="duotone" /></div>
        <div className={styles.metricValue}><p>En croissance</p><span><TrendUpIcon size={18} weight="bold" /></span></div>
        <div className={styles.sparkline}>
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <AreaChart data={illustrationData} margin={{ top: 8, right: 2, bottom: 0, left: 2 }} accessibilityLayer={false}>
              <defs><linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--green)" stopOpacity={.18} /><stop offset="100%" stopColor="var(--green)" stopOpacity={.02} /></linearGradient></defs>
              <Area type="linear" dataKey="value" stroke="var(--green)" strokeWidth={2} fill={`url(#${fillId})`} dot={false} activeDot={false} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
