#ifdef _WIN32
#define MAGNT_EXPORT __declspec(dllexport)
#define MAGNT_NOINLINE __declspec(noinline)
#else
#define MAGNT_EXPORT __attribute__((visibility("default")))
#define MAGNT_NOINLINE __attribute__((noinline))
#endif

MAGNT_EXPORT MAGNT_NOINLINE int rea_fixture_add(int left, int right) {
  return left + right + 7;
}

MAGNT_EXPORT MAGNT_NOINLINE int rea_fixture_subtract(int left, int right) {
  return left - right - 13;
}

int main(void) {
  return rea_fixture_add(11, 24) + rea_fixture_subtract(24, 11);
}
