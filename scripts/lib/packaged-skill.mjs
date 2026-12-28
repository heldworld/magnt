const INSTALL = "npm install --global ";

export function pinPackagedSkill(content, latest, pinned) {
  return content
    .split(INSTALL + latest)
    .map((part) => part.replaceAll(latest, pinned))
    .join(INSTALL + latest);
}

export function assertPackagedSkillRecoveryPinned(content, latest, pinned) {
  if (
    pinPackagedSkill(content, latest, pinned) !== content ||
    !content.includes(pinned)
  )
    throw new Error(
      "Packaged plugin skill recovery is not pinned to the shipped runtime",
    );
}
