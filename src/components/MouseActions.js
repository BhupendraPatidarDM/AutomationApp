import React, { useState } from 'react';

/**
 * MouseActions Component
 * Contains drag-drop, hover, double-click, and right-click examples
 * All elements have id and data-testid attributes
 */
const MouseActions = () => {
  const [dragMessage, setDragMessage] = useState('');
  const [doubleClickCount, setDoubleClickCount] = useState(0);
  const [contextMenuVisible, setContextMenuVisible] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });
  const [hoveredItem, setHoveredItem] = useState('');

  // Drag and Drop handlers
  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('text/plain', item);
    setDragMessage(`Dragging: ${item}`);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const item = e.dataTransfer.getData('text/plain');
    setDragMessage(`Dropped: ${item}`);
  };

  // Double click handler
  const handleDoubleClick = () => {
    setDoubleClickCount(prev => prev + 1);
  };

  // Right click (context menu) handler
  const handleRightClick = (e) => {
    e.preventDefault();
    setContextMenuPosition({ x: e.clientX, y: e.clientY });
    setContextMenuVisible(true);
  };

  const closeContextMenu = () => {
    setContextMenuVisible(false);
  };

  const handleContextMenuAction = (action) => {
    alert(`Context menu action: ${action}`);
    closeContextMenu();
  };

  return (
    <div 
      className="section" 
      id="mouse-actions" 
      data-testid="mouse-actions-section"
      onClick={closeContextMenu}
    >
      <h2>Mouse Actions</h2>

      {/* Drag and Drop */}
      <div className="form-group">
        <h3>Drag and Drop</h3>
        <div className="drag-drop-container">
          <div className="drag-items">
            <div
              id="drag-item-1"
              data-testid="drag-item-1"
              draggable
              onDragStart={(e) => handleDragStart(e, 'Item 1')}
              className="draggable-item"
            >
              Drag Item 1
            </div>
            <div
              id="drag-item-2"
              data-testid="drag-item-2"
              draggable
              onDragStart={(e) => handleDragStart(e, 'Item 2')}
              className="draggable-item"
            >
              Drag Item 2
            </div>
            <div
              id="drag-item-3"
              data-testid="drag-item-3"
              draggable
              onDragStart={(e) => handleDragStart(e, 'Item 3')}
              className="draggable-item"
            >
              Drag Item 3
            </div>
          </div>
          <div
            id="drop-zone"
            data-testid="drop-zone"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="drop-zone"
          >
            Drop Zone
          </div>
        </div>
        {dragMessage && (
          <p id="drag-message" data-testid="drag-message">{dragMessage}</p>
        )}
      </div>

      {/* Hover Tooltips */}
      <div className="form-group">
        <h3>Hover Tooltips</h3>
        <div className="hover-items">
          <div
            id="hover-item-1"
            data-testid="hover-item-1"
            className="hover-item"
            onMouseEnter={() => setHoveredItem('North')}
            onMouseLeave={() => setHoveredItem('')}
            title="Hover over me - North"
          >
            Hover North
            {hoveredItem === 'North' && (
              <span className="tooltip" data-testid="tooltip-north">
                This is North tooltip
              </span>
            )}
          </div>
          <div
            id="hover-item-2"
            data-testid="hover-item-2"
            className="hover-item"
            onMouseEnter={() => setHoveredItem('South')}
            onMouseLeave={() => setHoveredItem('')}
            title="Hover over me - South"
          >
            Hover South
            {hoveredItem === 'South' && (
              <span className="tooltip" data-testid="tooltip-south">
                This is South tooltip
              </span>
            )}
          </div>
          <div
            id="hover-item-3"
            data-testid="hover-item-3"
            className="hover-item"
            onMouseEnter={() => setHoveredItem('East')}
            onMouseLeave={() => setHoveredItem('')}
            title="Hover over me - East"
          >
            Hover East
            {hoveredItem === 'East' && (
              <span className="tooltip" data-testid="tooltip-east">
                This is East tooltip
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Double Click */}
      <div className="form-group">
        <h3>Double Click</h3>
        <button
          id="double-click-button"
          data-testid="double-click-button"
          onDoubleClick={handleDoubleClick}
        >
          Double Click Me
        </button>
        <p id="double-click-count" data-testid="double-click-count">
          Double clicked: {doubleClickCount} times
        </p>
      </div>

      {/* Right Click (Context Menu) */}
      <div className="form-group">
        <h3>Right Click</h3>
        <div
          id="right-click-area"
          data-testid="right-click-area"
          onContextMenu={handleRightClick}
          className="right-click-area"
        >
          Right click here for context menu
        </div>
        {contextMenuVisible && (
          <div
            id="context-menu"
            data-testid="context-menu"
            className="context-menu"
            style={{
              position: 'fixed',
              top: `${contextMenuPosition.y}px`,
              left: `${contextMenuPosition.x}px`
            }}
          >
            <div
              id="context-menu-option-1"
              data-testid="context-menu-option-1"
              onClick={() => handleContextMenuAction('Copy')}
            >
              Copy
            </div>
            <div
              id="context-menu-option-2"
              data-testid="context-menu-option-2"
              onClick={() => handleContextMenuAction('Paste')}
            >
              Paste
            </div>
            <div
              id="context-menu-option-3"
              data-testid="context-menu-option-3"
              onClick={() => handleContextMenuAction('Delete')}
            >
              Delete
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MouseActions;
