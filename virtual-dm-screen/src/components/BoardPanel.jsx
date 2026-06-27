// ---------------------------------------------------------------------------
// Tactical board — places bestiary entries as draggable tokens.
//
// Design (Solryn Master Instruction Set, Parts 2-3):
//   - Combatants and hazards are both placed here as TOKENS. A token is an
//     instance: its position, current HP and hostile flag live on the token,
//     never on the registry definition (registry stays immutable design data).
//   - Right-click a token → "Toggle Hostile". For a combatant this injects a
//     linked entry into the initiative tracker (or removes it). Hazards stay
//     passive — they never enter initiative.
// ---------------------------------------------------------------------------

import { useState, useRef } from 'react';
import { useAppState, makeId } from '../state/AppState.jsx';
import { solrynCombatants, solrynHazards } from '../data/solrynBestiary.js';

const REGISTRY = [...solrynCombatants, ...solrynHazards];

export default function BoardPanel() {
  const { state, update } = useAppState();
  const tokens = state.board.tokens;

  const boardRef = useRef(null);
  const dragId = useRef(null); // id of the token currently being dragged
  const [drag, setDrag] = useState(null); // { id, x, y } live position while dragging
  const [menu, setMenu] = useState(null); // { tokenId, x, y } open context menu

  // --- placing tokens -------------------------------------------------------
  function addToken(entry) {
    update((draft) => {
      draft.board.tokens.push({
        id: makeId(),
        refId: entry.id,
        name: entry.name,
        category: entry.category,
        type: entry.type,
        x: 50,
        y: 50, // dropped at board center; the DM drags it into place
        hostile: false,
        hp: entry.category === 'combatant' ? entry.hp ?? null : null,
        maxHp: entry.category === 'combatant' ? entry.hp ?? null : null,
        // Hazards carry their resolution detail for the token tooltip.
        save: entry.category === 'hazard' ? entry.save ?? null : null,
        effect: entry.category === 'hazard' ? entry.effect ?? null : null,
        encounterId: null,
      });
    });
  }

  function handleAdd(e) {
    const entry = REGISTRY.find((r) => r.id === e.target.value);
    if (entry) addToken(entry);
    e.target.value = '';
  }

  // --- dragging -------------------------------------------------------------
  function pointToPercent(clientX, clientY) {
    const rect = boardRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    return { x: clamp(x), y: clamp(y) };
  }

  function onTokenPointerDown(e, token) {
    if (e.button !== 0) return; // left button only; right-click opens the menu
    e.preventDefault();
    dragId.current = token.id;
    const { x, y } = pointToPercent(e.clientX, e.clientY);
    setDrag({ id: token.id, x, y });
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onBoardPointerMove(e) {
    if (!dragId.current) return;
    const { x, y } = pointToPercent(e.clientX, e.clientY);
    setDrag({ id: dragId.current, x, y });
  }

  function commitDrag() {
    if (!dragId.current || !drag) {
      dragId.current = null;
      setDrag(null);
      return;
    }
    const { id, x, y } = drag;
    update((draft) => {
      const t = draft.board.tokens.find((tk) => tk.id === id);
      if (t) {
        t.x = x;
        t.y = y;
      }
    });
    dragId.current = null;
    setDrag(null);
  }

  // --- hostile toggle + removal --------------------------------------------
  function toggleHostile(tokenId) {
    update((draft) => {
      const t = draft.board.tokens.find((tk) => tk.id === tokenId);
      if (!t || t.category !== 'combatant') return; // hazards never enter initiative
      const enc = draft.encounter;
      if (!t.hostile) {
        const cid = makeId();
        t.hostile = true;
        t.encounterId = cid;
        enc.combatants.push({
          id: cid,
          name: t.name,
          initiative: 0,
          hp: t.hp ?? null,
          maxHp: t.maxHp ?? null,
          conditions: [],
          libraryId: t.refId,
          tokenId: t.id, // link back so removal from either side stays in sync
        });
        enc.combatants.sort((a, b) => b.initiative - a.initiative);
      } else {
        removeFromInitiative(enc, t);
        t.hostile = false;
        t.encounterId = null;
      }
    });
    setMenu(null);
  }

  function removeToken(tokenId) {
    update((draft) => {
      const t = draft.board.tokens.find((tk) => tk.id === tokenId);
      if (t?.hostile) removeFromInitiative(draft.encounter, t);
      draft.board.tokens = draft.board.tokens.filter((tk) => tk.id !== tokenId);
    });
    setMenu(null);
  }

  function clearBoard() {
    if (tokens.length === 0) return;
    if (!window.confirm('Remove all tokens from the board?')) return;
    update((draft) => {
      draft.board.tokens.forEach((t) => {
        if (t.hostile) removeFromInitiative(draft.encounter, t);
      });
      draft.board.tokens = [];
    });
    setMenu(null);
  }

  const menuToken = menu ? tokens.find((t) => t.id === menu.tokenId) : null;

  return (
    <section className="panel board-panel" aria-label="Tactical board">
      <div className="panel-header">
        <h2>Board</h2>
        <div className="button-row">
          {REGISTRY.length > 0 && (
            <select aria-label="Place a token" defaultValue="" onChange={handleAdd}>
              <option value="" disabled>
                Place token…
              </option>
              <optgroup label="Combatants">
                {solrynCombatants.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Hazards">
                {solrynHazards.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name}
                  </option>
                ))}
              </optgroup>
            </select>
          )}
          {tokens.length > 0 && (
            <button type="button" className="danger ghost" onClick={clearBoard}>
              Clear board
            </button>
          )}
        </div>
      </div>

      <p className="empty-hint board-hint">
        Drag tokens to position them. Right-click a combatant and choose
        <strong> Toggle Hostile</strong> to add or remove it from the initiative
        tracker. Hazards (⚠) stay passive and never roll initiative.
      </p>

      <div
        className="board-surface"
        ref={boardRef}
        onPointerMove={onBoardPointerMove}
        onPointerUp={commitDrag}
        onPointerLeave={commitDrag}
      >
        {tokens.length === 0 && (
          <span className="board-empty">Board is empty — place a token above.</span>
        )}
        {tokens.map((t) => {
          const live = drag && drag.id === t.id ? drag : t;
          const hpLabel =
            t.category === 'combatant' && t.hp !== null ? `${Math.max(0, t.hp)}/${t.maxHp}` : '';
          return (
            <button
              type="button"
              key={t.id}
              className={`board-token ${t.category} ${t.hostile ? 'hostile' : ''} ${
                dragId.current === t.id ? 'dragging' : ''
              }`}
              style={{ left: `${live.x}%`, top: `${live.y}%` }}
              title={tokenTitle(t)}
              onPointerDown={(e) => onTokenPointerDown(e, t)}
              onContextMenu={(e) => {
                e.preventDefault();
                setMenu({ tokenId: t.id, x: e.clientX, y: e.clientY });
              }}
            >
              <span className="board-token-mark">{t.category === 'hazard' ? '⚠' : initials(t.name)}</span>
              <span className="board-token-name">{t.name}</span>
              {hpLabel && <span className="board-token-hp">{hpLabel}</span>}
            </button>
          );
        })}
      </div>

      {/* Right-click context menu */}
      {menu && menuToken && (
        <>
          <div className="context-overlay" onClick={() => setMenu(null)} onContextMenu={(e) => {
            e.preventDefault();
            setMenu(null);
          }} />
          <ul className="context-menu" role="menu" style={{ left: menu.x, top: menu.y }}>
            <li className="context-menu-title">{menuToken.name}</li>
            {menuToken.category === 'combatant' ? (
              <li role="menuitem">
                <button type="button" onClick={() => toggleHostile(menuToken.id)}>
                  {menuToken.hostile ? 'Remove from initiative' : 'Toggle Hostile → add to initiative'}
                </button>
              </li>
            ) : (
              <li className="context-menu-note">Hazard — passive, never in initiative</li>
            )}
            <li role="menuitem">
              <button type="button" className="danger" onClick={() => removeToken(menuToken.id)}>
                Remove from board
              </button>
            </li>
          </ul>
        </>
      )}
    </section>
  );
}

// --- helpers ----------------------------------------------------------------
function clamp(n) {
  return Math.max(2, Math.min(98, n));
}

function initials(name) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function tokenTitle(t) {
  if (t.category === 'hazard') {
    const save = t.save ? `${t.save.ability} save DC ${t.save.dc}` : 'save-based';
    return `${t.name} — Hazard (${t.type}). ${save}. ${t.effect ?? ''}`.trim();
  }
  const hp = t.maxHp != null ? `HP ${t.hp}/${t.maxHp}` : '';
  return `${t.name} — ${t.type}. ${hp}${t.hostile ? ' • Hostile (in initiative)' : ''}`.trim();
}

// Remove the initiative entry linked to a board token, keeping the turn
// pointer valid. Shared by toggle-off, remove-token and clear-board.
function removeFromInitiative(enc, token) {
  const idx = enc.combatants.findIndex(
    (c) => c.id === token.encounterId || c.tokenId === token.id
  );
  if (idx < 0) return;
  enc.combatants.splice(idx, 1);
  if (idx < enc.turnIndex) enc.turnIndex -= 1;
  if (enc.turnIndex >= enc.combatants.length) enc.turnIndex = 0;
}
