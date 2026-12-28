typedef int (*rea_cross_callback)(int);

volatile int rea_cross_global = 7;
const volatile char rea_cross_message[] = "MAGNT_GHIDRA_CROSS_FORMAT";

__attribute__((noinline, used)) int rea_cross_leaf(int value) {
  return value + rea_cross_global + rea_cross_message[0] - 'R';
}

__attribute__((noinline, used)) int rea_cross_branch(int value) {
  int adjusted = value > 10 ? value + 1 : -value;
  while (adjusted > 100) {
    adjusted -= rea_cross_global;
  }
  return rea_cross_leaf(adjusted);
}

__attribute__((noinline, used)) int rea_cross_indirect(
    rea_cross_callback callback, int value) {
  return callback(value);
}

#define MAGNT_CROSS_SWITCH_CASE(case_value) \
  case case_value:                        \
    return rea_cross_leaf(payload + case_value)

__attribute__((noinline, used)) int rea_cross_dense_switch(unsigned int selector,
                                                           int payload) {
  switch (selector) {
    MAGNT_CROSS_SWITCH_CASE(0);
    MAGNT_CROSS_SWITCH_CASE(1);
    MAGNT_CROSS_SWITCH_CASE(2);
    MAGNT_CROSS_SWITCH_CASE(3);
    MAGNT_CROSS_SWITCH_CASE(4);
    MAGNT_CROSS_SWITCH_CASE(5);
    MAGNT_CROSS_SWITCH_CASE(6);
    MAGNT_CROSS_SWITCH_CASE(7);
    MAGNT_CROSS_SWITCH_CASE(8);
    MAGNT_CROSS_SWITCH_CASE(9);
    MAGNT_CROSS_SWITCH_CASE(10);
    MAGNT_CROSS_SWITCH_CASE(11);
    MAGNT_CROSS_SWITCH_CASE(12);
    MAGNT_CROSS_SWITCH_CASE(13);
    MAGNT_CROSS_SWITCH_CASE(14);
    MAGNT_CROSS_SWITCH_CASE(15);
    MAGNT_CROSS_SWITCH_CASE(16);
    MAGNT_CROSS_SWITCH_CASE(17);
    MAGNT_CROSS_SWITCH_CASE(18);
    MAGNT_CROSS_SWITCH_CASE(19);
    MAGNT_CROSS_SWITCH_CASE(20);
    MAGNT_CROSS_SWITCH_CASE(21);
    MAGNT_CROSS_SWITCH_CASE(22);
    MAGNT_CROSS_SWITCH_CASE(23);
    MAGNT_CROSS_SWITCH_CASE(24);
    MAGNT_CROSS_SWITCH_CASE(25);
    MAGNT_CROSS_SWITCH_CASE(26);
    MAGNT_CROSS_SWITCH_CASE(27);
    MAGNT_CROSS_SWITCH_CASE(28);
    MAGNT_CROSS_SWITCH_CASE(29);
    MAGNT_CROSS_SWITCH_CASE(30);
    MAGNT_CROSS_SWITCH_CASE(31);
    MAGNT_CROSS_SWITCH_CASE(32);
    MAGNT_CROSS_SWITCH_CASE(33);
    MAGNT_CROSS_SWITCH_CASE(34);
    MAGNT_CROSS_SWITCH_CASE(35);
    MAGNT_CROSS_SWITCH_CASE(36);
    MAGNT_CROSS_SWITCH_CASE(37);
    MAGNT_CROSS_SWITCH_CASE(38);
    MAGNT_CROSS_SWITCH_CASE(39);
    default:
      return -1;
  }
}

#undef MAGNT_CROSS_SWITCH_CASE

__attribute__((noinline, used, visibility("default"))) int rea_cross_entry(void) {
  return rea_cross_branch(35) + rea_cross_indirect(rea_cross_leaf, 0);
}

__attribute__((used, visibility("default"))) void rea_cross_start(void) {
  volatile int result = rea_cross_entry();
  (void)result;
  for (;;) {
  }
}
