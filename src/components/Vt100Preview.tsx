import { Lang, UI_COPY } from '../data/i18n';

interface Vt100PreviewProps {
  lang: Lang;
  expanded?: boolean;
}

export function Vt100Preview({ lang, expanded = false }: Vt100PreviewProps) {
  const screenText = expanded
    ? `+--------------------------------------------------+
|  MSP430FR5994 :: mspgame  [UART eUSCI_A0 115200] |
+--------------------------------------------------+
|  FRAM CKPT: SLOT_B [OK]     CRC-16: 0x4A9C       |
|  INPUT    : ANSI KEYS / LAUNCHPAD S1-S2          |
|                                                  |
|   > [1] PLAY TERMINAL ARCADE                     |
|     [2] RESUME FRAM CHECKPOINT                   |
|     [3] DIAGNOSTICS & CRC STATUS                 |
+--------------------------------------------------+`
    : `+----------------------------------------+
| MSP430FR5994 :: mspgame [ANSI/VT100]   |
| FRAM CKPT: OK (CRC-16)  UART: 115200   |
| > [PLAY]  [RESUME]  [S1/S2 INPUT]      |
+----------------------------------------+`;

  const srSummary =
    lang === 'pt'
      ? 'Prévia ilustrativa de terminal ANSI/VT100 conectado ao MSP430FR5994 via UART a 115200 baud, exibindo status de checkpoint FRAM com CRC-16 e menu de jogos.'
      : 'Illustrative ANSI/VT100 serial terminal preview connected to the MSP430FR5994 over UART at 115200 baud, showing CRC-16 FRAM checkpoint status and game menu.';

  return (
    <div className={`vt100-screen mono ${expanded ? 'expanded' : ''}`}>
      <span className="sr-only">{srSummary}</span>
      <div className="vt100-bar" aria-hidden="true">
        <span>{expanded ? UI_COPY.modal.terminalLabel[lang] : 'eUSCI_A0 · VT100 OVER UART'}</span>
        <span className="vt100-dots">
          <span />
          <span />
          <span />
        </span>
      </div>
      <pre className="vt100-body" aria-hidden="true">
        {screenText}
        {'\n'}
        $ ready<span className="vt100-cursor" />
      </pre>
    </div>
  );
}
