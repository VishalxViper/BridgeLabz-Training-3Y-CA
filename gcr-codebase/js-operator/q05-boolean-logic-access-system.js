// Q5. Boolean Logic Access System
function evaluateHomeSecurity(isDoorLocked, isWindowClosed, isAlarmOn, isOwnerInside) {
  // Secure only when alarm is on, door & window are closed, and owner is inside
  const isAllEntriesSealed = isDoorLocked && isWindowClosed;
  const isBreachDetected = !isAlarmOn || !isAllEntriesSealed || !isOwnerInside;
  const status = !isBreachDetected ? "Secure" : "Unsafe";

  console.log(
    `DoorLocked=${isDoorLocked}, WindowClosed=${isWindowClosed}, AlarmOn=${isAlarmOn}, OwnerInside=${isOwnerInside} => ${status}`
  );
}

// Test multiple combinations
evaluateHomeSecurity(true, true, true, true);    // Secure
evaluateHomeSecurity(true, false, true, true);   // Unsafe (window open)
evaluateHomeSecurity(true, true, false, true);   // Unsafe (alarm off)
evaluateHomeSecurity(true, true, true, false);   // Unsafe (owner outside)
