/**
 * @file meSheet (mesheet)
 * meSheet Studio — Reactive Financial Modeling & High-Volume Spreadsheet
 * Part of meCraft Creative & Document Suite
 */

import { StudioShell } from '@mecraft/studio-shell';
import { toThaiBahtText, toThaiNumerals } from '@mecraft/core-bridge';

export const APP_METADATA = {
  id: 'mesheet',
  name: 'meSheet',
  title: 'meSheet Studio — Reactive Financial Modeling & High-Volume Spreadsheet',
  tagline: 'Reactive Financial Modeling & High-Volume Spreadsheet',
  category: 'DOCUMENT',
  version: '1.0.0',
  status: 'preview',
  inspiredBy: 'Microsoft Excel / Luckysheet',
  supportedExtensions: [".xlsx",".csv",".tsv"],
  privacyInvariant: '100% In-Device RAM Privacy (Zero-Cloud Upload)'
} as const;

export function getAppInfo() {
  return APP_METADATA;
}

export function createStudioShell(target?: HTMLElement | string): StudioShell {
  const shell = new StudioShell({
    appId: 'mesheet',
    appName: 'meSheet',
    appTag: 'Preview',
    showUpdateBtn: false,
    autoSteamStartup: false,
    version: '1.0.0',
    documentTitle: 'meSheet Studio — Reactive Financial Modeling & High-Volume Spreadsheet',
    theme: 'navy-black',
    menu: [
    {
        "id": "file",
        "disabled": true,
        "label": "File",
        "items": [
            {
                "id": "export-xlsx",
                "disabled": true,
                "label": "Export XLSX"
            }
        ]
    }
],
    ribbon: [
    {
        "id": "tools",
        "tools": [
            {
                "id": "sum",
                "disabled": true,
                "label": "∑ AutoSum"
            },
            {
                "id": "bold",
                "disabled": true,
                "label": "Bold"
            },
            {
                "id": "chart",
                "disabled": true,
                "label": "Insert Chart"
            },
            {
                "id": "filter",
                "disabled": true,
                "label": "Filter"
            },
            {
                "id": "bahttext",
                "disabled": true,
                "label": "฿ BAHTTEXT"
            },
            {
                "id": "thai-num",
                "disabled": true,
                "label": "๑๒๓ เลขไทย"
            }
        ]
    }
],
    panes: {
      left: {
        title: 'Workbook Sheets',
        initialWidth: 160,
        minWidth: 140,
        collapsible: true,
        content: "<div style=\"padding: 10px; font-size: 11px; color: #f1f5f9;\">Sheet 1: Q4_Financial_Model</div>"
      },
      center: {
        content: "<div style=\"display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; background: #080a0f; color: #10b981;\">Preview • Spreadsheet layout sample</div>"
      },
      right: {
        title: 'Cell Formula Inspector',
        initialWidth: 260,
        minWidth: 180,
        collapsible: true,
        content: "<div style=\"padding: 12px; font-size: 11px; color: #94a3b8; line-height: 1.6;\"><div style=\"color: #f1f5f9; font-weight: 600; margin-bottom: 6px;\">Formula Engine</div><code>=BAHTTEXT(SUM(B2:B12) * 1.07)</code><div style=\"margin-top: 8px; color: #10b981; font-weight: 500;\">หนึ่งหมื่นสองพันห้าร้อยยี่สิบบาทถ้วน</div></div>"
      }
    },
    statusBar: {
      showPrivacyBadge: true,
      items: [
    {
        "id": "status-msg",
        "content": "meSheet Ready · 0 errors"
    }
]
    }
  });

  if (target) {
    shell.mount(target);
  }

  return shell;
}
