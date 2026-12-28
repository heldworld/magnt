#include <stdlib.h>
#include <string.h>
#include <errno.h>

extern void *__tls_get_addr(void *);
extern int *__errno_location(void);
extern void rea_unknown_stop(void);
extern void _Unwind_Resume(void *) __attribute__((noreturn));
volatile unsigned long rea_after_call;

void *rea_malloc(size_t n) {
    void *p = malloc(n);
    rea_after_call++;
    return p;
}
void *rea_malloc_adjacent(size_t n) {
    void *p = malloc(n);
    rea_after_call++;
    return p;
}
__attribute__((visibility("hidden"))) void *rea_tls(void *p) {
    void *value = __tls_get_addr(p);
    rea_after_call++;
    return value;
}
__attribute__((visibility("hidden"))) void *rea_tls_chain(void *p) {
    void *value = rea_tls(p);
    rea_after_call++;
    return value;
}
void *rea_tls_outer(void *p) {
    void *value = rea_tls_chain(p);
    rea_after_call++;
    return value;
}
void *rea_memcpy(void *out, const void *in, size_t n) {
    void *value = memcpy(out, in, n);
    rea_after_call++;
    return value;
}
void *rea_memset(void *out, int c, size_t n) {
    void *value = memset(out, c, n);
    rea_after_call++;
    return value;
}
size_t rea_strlen(const char *p) {
    size_t value = strlen(p);
    rea_after_call++;
    return value;
}
int *rea_errno(void) {
    int *p = __errno_location();
    rea_after_call++;
    return p;
}
void rea_unknown(void) {
    rea_unknown_stop();
    rea_after_call++;
}
void rea_abort(void) { abort(); }
void rea_unwind(void *p) { _Unwind_Resume(p); }
void rea_local_stop(void) { __builtin_trap(); }
int rea_local_return(void) { return 1658; }

#define MAGNT_TEXT(value) #value
#define MAGNT_STRING(value) MAGNT_TEXT(value)
#define MAGNT_SYMBOL(name) MAGNT_STRING(__USER_LABEL_PREFIX__) #name
#if defined(__x86_64__)
#define MAGNT_ADDRESS(reg, name) "leaq " MAGNT_SYMBOL(name) "(%%rip), %%" reg "\n\t"
#define MAGNT_CALL "call *%%rax"
#define MAGNT_CLOBBERS "rax", "rcx", "memory"
#define MAGNT_SELECT "testl %k0, %k0\n\t" MAGNT_ADDRESS("rax", rea_computed_return) \
    MAGNT_ADDRESS("rcx", rea_computed_stop) "cmoveq %%rcx, %%rax\n\t"
#elif defined(__aarch64__)
#if defined(__APPLE__)
#define MAGNT_ADDRESS(reg, name) \
    "adrp " reg ", " MAGNT_SYMBOL(name) "@PAGE\n\tadd " reg ", " reg ", " MAGNT_SYMBOL(name) "@PAGEOFF\n\t"
#else
#define MAGNT_ADDRESS(reg, name) \
    "adrp " reg ", " MAGNT_SYMBOL(name) "\n\tadd " reg ", " reg ", :lo12:" MAGNT_SYMBOL(name) "\n\t"
#endif
#define MAGNT_CALL "blr x16"
#define MAGNT_CLOBBERS "x16", "x17", "x30", "cc", "memory"
#define MAGNT_SELECT "cmp %w0, #0\n\t" MAGNT_ADDRESS("x16", rea_computed_return) \
    MAGNT_ADDRESS("x17", rea_computed_stop) "csel x16, x17, x16, eq\n\t"
#else
#error "no-return.c needs an x86-64 or AArch64 computed call"
#endif
#if defined(__x86_64__)
#define MAGNT_TARGET "rax"
#else
#define MAGNT_TARGET "x16"
#endif
#define MAGNT_CONSTANT_CALL(name) __asm__ volatile(MAGNT_ADDRESS(MAGNT_TARGET, name) MAGNT_CALL ::: MAGNT_CLOBBERS)
#define MAGNT_CONDITIONAL_CALL(code) __asm__ volatile(MAGNT_SELECT MAGNT_CALL :: "r"(code) : MAGNT_CLOBBERS)
__attribute__((visibility("hidden"), noreturn, noinline)) void rea_computed_stop(void) { __builtin_trap(); }
__attribute__((visibility("hidden"), noinline)) void rea_computed_return(void) { rea_after_call++; }
void rea_constant_call(void) {
    MAGNT_CONSTANT_CALL(rea_computed_stop);
    rea_after_call++;
}
void rea_constant_call_two_targets(void) {
    MAGNT_CONSTANT_CALL(rea_computed_stop);
    rea_after_call++;
}
void rea_constant_call_overridden(void) {
    MAGNT_CONSTANT_CALL(rea_computed_stop);
    rea_after_call++;
}
static void (*rea_stop_hook)(void) = rea_computed_stop;
void rea_set_stop_hook(void (*hook)(void)) { rea_stop_hook = hook; }
void rea_hook_call(void) {
    rea_stop_hook();
    rea_after_call++;
}
void rea_conditional_call(int code) {
    MAGNT_CONDITIONAL_CALL(code);
    rea_after_call++;
}
