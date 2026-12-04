const PROTECTED_BRANCHES = ['main', 'master'];

export function evaluateCommand(command, { currentBranch = '' } = {}) {
  const cmd = String(command).replace(/\s+/g, ' ').trim();

  if (/\bgit\s+push\b/.test(cmd)) {
    const isForce = /\s(--force(?!-with-lease)|-f)(\s|$)/.test(cmd);
    const targetsProtected = PROTECTED_BRANCHES.some((b) => new RegExp(`(\\s|:)${b}(\\s|$)`).test(cmd));
    const positional = cmd.split(/\bgit\s+push\b/)[1].split(' ').filter((a) => a && !a.startsWith('-'));
    const implicitRefspec = positional.length <= 1;
    const onProtected = PROTECTED_BRANCHES.includes(currentBranch);

    if (targetsProtected || (onProtected && implicitRefspec)) {
      return {
        permission: 'deny',
        user_message: 'Đã chặn push thẳng lên main/master. Hãy tạo branch và mở PR.',
        agent_message: 'Pushing to a protected branch is not allowed. Create a feature branch and open a PR (skill masterui-pr-flow).',
      };
    }
    if (isForce) {
      return {
        permission: 'ask',
        user_message: 'Lệnh force push. Xác nhận trước khi chạy (nên dùng --force-with-lease).',
        agent_message: 'Force push requires user confirmation. Prefer --force-with-lease on your own feature branch.',
      };
    }
  }

  if (/\bgit\s+reset\s+--hard\b/.test(cmd) || /\bgit\s+clean\s+-[a-z]*f/.test(cmd)) {
    return {
      permission: 'ask',
      user_message: 'Lệnh git có thể làm mất thay đổi chưa commit. Xác nhận trước khi chạy.',
      agent_message: 'Destructive git command requires user confirmation.',
    };
  }

  if (/\brm\s+-[a-z]*r[a-z]*f|\brm\s+-[a-z]*f[a-z]*r|Remove-Item\b.*-Recurse/i.test(cmd)) {
    return {
      permission: 'ask',
      user_message: 'Lệnh xoá đệ quy. Xác nhận trước khi chạy.',
      agent_message: 'Recursive delete requires user confirmation.',
    };
  }

  return { permission: 'allow' };
}
