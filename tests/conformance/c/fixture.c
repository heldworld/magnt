#include <stdio.h>

volatile int rea_c_global = 7;

#define MAGNT_LONG_CHUNK "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
#define MAGNT_LONG_256 MAGNT_LONG_CHUNK MAGNT_LONG_CHUNK MAGNT_LONG_CHUNK MAGNT_LONG_CHUNK
#define MAGNT_LONG_1024 MAGNT_LONG_256 MAGNT_LONG_256 MAGNT_LONG_256 MAGNT_LONG_256
__attribute__((used)) const char rea_long_literal[] =
    "MAGNT_LONG_LITERAL_" MAGNT_LONG_1024 MAGNT_LONG_1024 MAGNT_LONG_1024 MAGNT_LONG_1024 "needle";
__attribute__((used)) const char rea_fragmented_literal[] =
    "MAGNT_FRAGMENTED_LITERAL_" MAGNT_LONG_256 MAGNT_LONG_256 "fragment_tail";
__attribute__((used)) const char rea_utf8_literal[] = "MAGNT_UTF8_é_😀";
__attribute__((used)) const char rea_ellipsis_literal[] = "MAGNT_LITERAL_…";
__attribute__((used)) const char rea_latin1_literal[] = "MAGNT_LATIN1_\xff";

__attribute__((noinline, used)) void rea_long_literal_procedure(void) {
  puts(rea_long_literal);
  puts(rea_fragmented_literal);
  puts(rea_utf8_literal);
  puts("MAGNT_ESCAPED_\"\\line\nend\t\r");
  puts("MAGNT_LITERAL_BACKSLASH_\\n");
  puts(rea_ellipsis_literal);
  puts(rea_latin1_literal);
}

__attribute__((noinline, used)) int rea_leaf(int value) {
  puts("MAGNT_C_LEAF");
  return value + rea_c_global;
}

__attribute__((noinline, used)) int rea_branch(int value) {
  return value > 3 ? rea_leaf(value) : rea_leaf(-value);
}

__attribute__((noinline, used)) int rea_entry(void) {
  puts("MAGNT_C_ENTRY");
  volatile int input = 5;
  return rea_branch(input);
}

int main(void) { return rea_entry() == 12 ? 0 : 1; }

__attribute__((noinline, used)) int rea_cycle_b(int value);

__attribute__((noinline, used)) int rea_cycle_a(int value) {
  return value > 0 ? rea_cycle_b(value - 1) : value;
}

__attribute__((noinline, used)) int rea_cycle_b(int value) {
  return value > 0 ? rea_cycle_a(value - 1) : value;
}
