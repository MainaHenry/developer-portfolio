const projects = {
  tasks: { title: 'Task Board', description: 'Create, edit and delete tasks, move them through Todo, Doing and Done, and view completion progress. The Node.js API persists entries in a local JSON file.', command: 'npm run tasks', url: 'Open http://127.0.0.1:3000 in your browser.' },
  expenses: { title: 'Expense Ledger', description: 'Record expenses by category, edit entries and see the total. The browser communicates with a Node.js API that validates and stores records locally.', command: 'npm run expenses', url: 'Open http://127.0.0.1:3001 in your browser.' }
};
const dialog = document.querySelector('#project-dialog');
for (const button of document.querySelectorAll('[data-project]')) {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-command').textContent = project.command;
    document.querySelector('#dialog-url').textContent = project.url;
    dialog.showModal();
  });
}
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
