
import React, { memo, useCallback } from 'react';

/**
 * Generic reusable data table component
 */
export const DataTable = memo(function DataTable({
  data = [],
  columns = [],
  rowKey = (item) => item._id || item.id,
  onRowAction,
  isLoading = false,
  emptyMessage = 'No data found.',
  striped = true,
  hoverable = true,
}) {
  const getRowKey = useCallback(
    (item, index) => {
      const key =
        typeof rowKey === 'function'
          ? rowKey(item, index)
          : item?.[rowKey];

      return key != null && key !== ''
        ? String(key)
        : `row-${index}`;
    },
    [rowKey]
  );

  const getColumnKey = (col, index) => {
    return String(
      col.id ??
      col.key ??
      col.accessor ??
      col.header ??
      `column-${index}`
    );
  };

  if (isLoading) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '48px',
          color: '#64748b',
        }}
      >
        Loading...
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '48px',
          background: 'white',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
        }}
      >
        <p style={{ color: '#64748b', fontSize: '15px' }}>
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
    >
      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13.5px',
            textAlign: 'left',
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: '1px solid #e2e8f0',
                background: '#f8fafc',
                color: '#64748b',
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              {columns.map((col, index) => (
                <th
                  key={getColumnKey(col, index)}
                  scope="col"
                  style={{
                    padding: '12px 16px',
                    textAlign: col.align || 'left',
                    width: col.width,
                    whiteSpace: col.noWrap ? 'nowrap' : 'normal',
                  }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => {
              const currentRowKey = getRowKey(item, index);

              return (
                <tr
                  key={currentRowKey}
                  style={{
                    borderBottom:
                      index < data.length - 1
                        ? '1px solid #f1f5f9'
                        : 'none',
                    background:
                      striped && index % 2 === 1
                        ? '#fafbfc'
                        : 'transparent',
                    transition: hoverable
                      ? 'background 0.15s ease'
                      : 'none',
                    verticalAlign: 'top',
                  }}
                  onMouseEnter={
                    hoverable
                      ? (e) => {
                          e.currentTarget.style.background = '#f1f5f9';
                        }
                      : undefined
                  }
                  onMouseLeave={
                    hoverable
                      ? (e) => {
                          e.currentTarget.style.background =
                            striped && index % 2 === 1
                              ? '#fafbfc'
                              : 'transparent';
                        }
                      : undefined
                  }
                  onClick={
                    onRowAction
                      ? () => onRowAction(item)
                      : undefined
                  }
                >
                  {columns.map((col, colIndex) => {
                    const columnKey = getColumnKey(col, colIndex);
                    const accessor = col.accessor ?? col.key;

                    const content = col.render
                      ? col.render(item)
                      : col.cell
                        ? col.cell(item)
                        : accessor
                          ? item?.[accessor] ?? '—'
                          : '—';

                    return (
                      <td
                        key={`${currentRowKey}-${columnKey}`}
                        style={{
                          padding: '14px 16px',
                          textAlign: col.align || 'left',
                          color: col.color || '#334155',
                          whiteSpace: col.noWrap ? 'nowrap' : 'normal',
                          maxWidth: col.maxWidth,
                          overflow: col.maxWidth ? 'hidden' : 'visible',
                          textOverflow: col.maxWidth
                            ? 'ellipsis'
                            : 'clip',
                        }}
                      >
                        {content}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
});

DataTable.displayName = 'DataTable';

export default DataTable;
