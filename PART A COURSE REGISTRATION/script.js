* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%);
    min-height: 100vh;
    padding: 24px;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
}

/* Header Styles */
.header {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 24px;
    margin-bottom: 24px;
}

.header-content {
    display: flex;
    align-items: center;
    gap: 12px;
}

.header h1 {
    font-size: 28px;
    color: #1f2937;
}

.subtitle {
    color: #6b7280;
    margin-top: 8px;
}

.icon-book {
    width: 32px;
    height: 32px;
    color: #4f46e5;
}

.icon-small {
    width: 20px;
    height: 20px;
    color: #4f46e5;
}

.icon-large {
    width: 64px;
    height: 64px;
    color: #9ca3af;
    opacity: 0.5;
}

/* Form Section */
.form-section,
.table-section {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 24px;
    margin-bottom: 24px;
}

.section-title {
    font-size: 20px;
    color: #1f2937;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.success-message {
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    color: #065f46;
    padding: 12px 16px;
    border-radius: 8px;
    margin-bottom: 16px;
}

.success-message.hidden {
    display: none;
}

.form-container {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.form-group label {
    font-size: 14px;
    font-weight: 500;
    color: #374151;
}

.form-group input {
    padding: 10px 16px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 14px;
    transition: all 0.2s;
    outline: none;
}

.form-group input:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.form-group input.error {
    border-color: #ef4444;
}

.error-message {
    color: #ef4444;
    font-size: 12px;
    min-height: 16px;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}

.submit-btn {
    background: #4f46e5;
    color: white;
    font-weight: 600;
    padding: 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.2s;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.submit-btn:hover {
    background: #4338ca;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
}

/* Table Section */
.empty-state {
    text-align: center;
    padding: 48px 24px;
    color: #6b7280;
}

.empty-state p {
    margin-top: 16px;
}

.table-container {
    overflow-x: auto;
}

.table-container.hidden {
    display: none;
}

table {
    width: 100%;
    border-collapse: collapse;
}

thead tr {
    background: #eff6ff;
    border-bottom: 1px solid #dbeafe;
}

th {
    text-align: left;
    padding: 12px 16px;
    font-weight: 600;
    color: #374151;
    font-size: 14px;
}

tbody tr {
    border-bottom: 1px solid #f3f4f6;
    transition: background 0.2s;
}

tbody tr:hover {
    background: #f9fafb;
}

td {
    padding: 12px 16px;
    font-size: 14px;
    color: #1f2937;
}

.matric-number {
    font-family: 'Courier New', monospace;
    font-size: 13px;
}

.course-code {
    font-weight: 600;
    color: #4f46e5;
}

.date {
    color: #6b7280;
    font-size: 13px;
}

.delete-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: #ef4444;
    padding: 4px;
    transition: color 0.2s;
}

.delete-btn:hover {
    color: #dc2626;
}

.delete-icon {
    width: 18px;
    height: 18px;
}

/* Responsive Design */
@media (max-width: 768px) {
    .form-row {
        grid-template-columns: 1fr;
    }

    .header h1 {
        font-size: 24px;
    }

    table {
        font-size: 12px;
    }

    th, td {
        padding: 8px;
    }
}