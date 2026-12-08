const workspace = document.querySelector('[data-workflow]');

if (workspace) {
  const navigation = workspace.querySelector('.product-steps');
  const steps = Array.from(navigation.querySelectorAll('button'));
  const screens = Array.from(workspace.querySelectorAll('.product-screen'));
  const actions = workspace.querySelectorAll('[data-next]');
  const approve = workspace.querySelector('[data-approve]');
  const draftStatus = workspace.querySelector('[data-draft-status]');
  const approvalEvent = workspace.querySelector('[data-approval-event]');
  const approvalMessage = workspace.querySelector('[data-approval-message]');

  function showScreen(id, moveFocus = false) {
    const activeScreen = screens.find(screen => screen.id === id);
    steps.forEach(step => step.setAttribute('aria-pressed', String(step.getAttribute('aria-controls') === id)));
    screens.forEach(screen => { screen.hidden = screen !== activeScreen; });
    if (moveFocus) activeScreen.querySelector('h3').focus();
  }

  steps.forEach(step => step.addEventListener('click', () => showScreen(step.getAttribute('aria-controls'))));
  actions.forEach(action => {
    action.addEventListener('click', () => showScreen(action.dataset.next, true));
    action.hidden = false;
  });

  approve.addEventListener('click', () => {
    const approved = approvalEvent.hidden;
    approvalEvent.hidden = !approved;
    draftStatus.textContent = approved ? 'Approved' : 'Awaiting approval';
    draftStatus.classList.toggle('status-review', !approved);
    approve.textContent = approved ? 'Undo sample approval' : 'Approve sample draft';
    approvalMessage.textContent = approved ? 'Sample approval recorded. Nothing was sent.' : '';
  });

  showScreen('workflow-review');
  navigation.hidden = false;
  approve.hidden = false;
}
