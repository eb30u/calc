window.POLYCALC_LANGUAGES = [
  {
    "language": "C",
    "slug": "c",
    "status": "done",
    "source": "calc.c",
    "sourceText": "#define _CRT_SECURE_NO_WARNINGS\n#include <ctype.h>\n#include <math.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n/* ---------------- error handling ---------------- */\n\nstatic const char *g_err = NULL;\n\nstatic void set_err(const char *msg) {\n    if (!g_err) g_err = msg;\n}\n\nstatic double finite_or_err(double v) {\n    if (!isfinite(v)) {\n        set_err(\"overflow\");\n        return 0.0;\n    }\n    return v;\n}\n\n/* ---------------- tokenizer ---------------- */\n\ntypedef enum {\n    T_NUM,\n    T_IDENT,\n    T_MOD,\n    T_PLUS,\n    T_MINUS,\n    T_STAR,\n    T_SLASH,\n    T_CARET,\n    T_LPAREN,\n    T_RPAREN,\n    T_BANG,\n    T_PERCENT,\n    T_EOF\n} TokType;\n\ntypedef struct {\n    TokType type;\n    double num;\n    char *ident;\n} Token;\n\ntypedef struct {\n    Token *items;\n    int count;\n    int cap;\n} TokList;\n\nstatic void tok_push(TokList *list, Token t) {\n    if (list->count >= list->cap) {\n        int ncap = list->cap ? list->cap * 2 : 64;\n        Token *n = (Token *)realloc(list->items, (size_t)ncap * sizeof(Token));\n        if (!n) {\n            set_err(\"overflow\");\n            return;\n        }\n        list->items = n;\n        list->cap = ncap;\n    }\n    list->items[list->count++] = t;\n}\n\nstatic void tok_free(TokList *list) {\n    for (int i = 0; i < list->count; i++) {\n        free(list->items[i].ident);\n    }\n    free(list->items);\n    list->items = NULL;\n    list->count = list->cap = 0;\n}\n\nstatic int is_ident_start(int c) {\n    return isalpha((unsigned char)c) || c == '_';\n}\n\nstatic int is_ident_char(int c) {\n    return isalnum((unsigned char)c) || c == '_';\n}\n\nstatic void tokenize(const char *src, TokList *out) {\n    const char *p = src;\n    out->items = NULL;\n    out->count = out->cap = 0;\n\n    while (*p && !g_err) {\n        if (isspace((unsigned char)*p)) {\n            p++;\n            continue;\n        }\n\n        char c = *p;\n\n        /* number: digits with optional fraction and optional exponent */\n        if (isdigit((unsigned char)c) ||\n            (c == '.' && isdigit((unsigned char)p[1]))) {\n            const char *start = p;\n            while (isdigit((unsigned char)*p)) p++;\n            if (*p == '.') {\n                p++;\n                while (isdigit((unsigned char)*p)) p++;\n            }\n            /* exponent only when followed by optional sign + at least one digit */\n            if (*p == 'e' || *p == 'E') {\n                const char *q = p + 1;\n                if (*q == '+' || *q == '-') q++;\n                if (isdigit((unsigned char)*q)) {\n                    p = q + 1;\n                    while (isdigit((unsigned char)*p)) p++;\n                }\n            }\n            size_t len = (size_t)(p - start);\n            char *buf = (char *)malloc(len + 1);\n            if (!buf) {\n                set_err(\"overflow\");\n                break;\n            }\n            memcpy(buf, start, len);\n            buf[len] = '\\0';\n            double v = strtod(buf, NULL);\n            free(buf);\n            if (!isfinite(v)) {\n                set_err(\"overflow\");\n                break;\n            }\n            Token t;\n            t.type = T_NUM;\n            t.num = v;\n            t.ident = NULL;\n            tok_push(out, t);\n            continue;\n        }\n\n        if (is_ident_start(c)) {\n            const char *start = p;\n            while (is_ident_char(*p)) p++;\n            size_t len = (size_t)(p - start);\n            char *buf = (char *)malloc(len + 1);\n            if (!buf) {\n                set_err(\"overflow\");\n                break;\n            }\n            memcpy(buf, start, len);\n            buf[len] = '\\0';\n            Token t;\n            t.num = 0.0;\n            if (strcmp(buf, \"mod\") == 0) {\n                free(buf);\n                t.type = T_MOD;\n                t.ident = NULL;\n            } else {\n                t.type = T_IDENT;\n                t.ident = buf;\n            }\n            tok_push(out, t);\n            continue;\n        }\n\n        Token t;\n        t.num = 0.0;\n        t.ident = NULL;\n        switch (c) {\n            case '+': t.type = T_PLUS; break;\n            case '-': t.type = T_MINUS; break;\n            case '*': t.type = T_STAR; break;\n            case '/': t.type = T_SLASH; break;\n            case '^': t.type = T_CARET; break;\n            case '(': t.type = T_LPAREN; break;\n            case ')': t.type = T_RPAREN; break;\n            case '!': t.type = T_BANG; break;\n            case '%': t.type = T_PERCENT; break;\n            default:\n                set_err(\"syntax\");\n                return;\n        }\n        p++;\n        tok_push(out, t);\n    }\n\n    if (!g_err) {\n        Token eof;\n        eof.type = T_EOF;\n        eof.num = 0.0;\n        eof.ident = NULL;\n        tok_push(out, eof);\n    }\n}\n\n/* ---------------- evaluator ---------------- */\n\nstatic Token *g_toks;\nstatic int g_pos;\nstatic int g_deg;\nstatic double g_ans;\n\nstatic Token *peek(void) { return &g_toks[g_pos]; }\nstatic Token *advance(void) { return &g_toks[g_pos++]; }\n\nstatic int is_const_name(const char *name) {\n    return strcmp(name, \"pi\") == 0 || strcmp(name, \"e\") == 0 ||\n           strcmp(name, \"tau\") == 0 || strcmp(name, \"phi\") == 0 ||\n           strcmp(name, \"ans\") == 0;\n}\n\nstatic int is_func_name(const char *name) {\n    static const char *names[] = {\n        \"sqrt\", \"cbrt\", \"abs\", \"ln\", \"log\", \"log2\", \"exp\",\n        \"sin\", \"cos\", \"tan\", \"asin\", \"acos\", \"atan\",\n        \"sinh\", \"cosh\", \"tanh\", \"asinh\", \"acosh\", \"atanh\",\n        \"floor\", \"ceil\", \"round\"\n    };\n    for (size_t i = 0; i < sizeof(names) / sizeof(names[0]); i++) {\n        if (strcmp(name, names[i]) == 0) return 1;\n    }\n    return 0;\n}\n\nstatic double get_const(const char *name) {\n    if (strcmp(name, \"pi\") == 0) return 3.14159265358979323846;\n    if (strcmp(name, \"e\") == 0) return 2.71828182845904523536;\n    if (strcmp(name, \"tau\") == 0) return 6.28318530717958647692;\n    if (strcmp(name, \"phi\") == 0) return 1.61803398874989484820;\n    if (strcmp(name, \"ans\") == 0) return g_ans;\n    return 0.0;\n}\n\nstatic double apply_func(const char *name, double x) {\n    double r = 0.0;\n    double deg2rad = 3.14159265358979323846 / 180.0;\n    double rad2deg = 180.0 / 3.14159265358979323846;\n\n    if (strcmp(name, \"sqrt\") == 0) {\n        if (x < 0.0) { set_err(\"domain\"); return 0.0; }\n        r = sqrt(x);\n    } else if (strcmp(name, \"cbrt\") == 0) {\n        r = cbrt(x);\n    } else if (strcmp(name, \"abs\") == 0) {\n        r = fabs(x);\n    } else if (strcmp(name, \"ln\") == 0) {\n        if (x <= 0.0) { set_err(\"domain\"); return 0.0; }\n        r = log(x);\n    } else if (strcmp(name, \"log\") == 0) {\n        if (x <= 0.0) { set_err(\"domain\"); return 0.0; }\n        r = log10(x);\n    } else if (strcmp(name, \"log2\") == 0) {\n        if (x <= 0.0) { set_err(\"domain\"); return 0.0; }\n        r = log2(x);\n    } else if (strcmp(name, \"exp\") == 0) {\n        r = exp(x);\n    } else if (strcmp(name, \"sin\") == 0) {\n        r = sin(g_deg ? x * deg2rad : x);\n    } else if (strcmp(name, \"cos\") == 0) {\n        r = cos(g_deg ? x * deg2rad : x);\n    } else if (strcmp(name, \"tan\") == 0) {\n        r = tan(g_deg ? x * deg2rad : x);\n    } else if (strcmp(name, \"asin\") == 0) {\n        if (x < -1.0 || x > 1.0) { set_err(\"domain\"); return 0.0; }\n        r = asin(x);\n        if (g_deg) r *= rad2deg;\n    } else if (strcmp(name, \"acos\") == 0) {\n        if (x < -1.0 || x > 1.0) { set_err(\"domain\"); return 0.0; }\n        r = acos(x);\n        if (g_deg) r *= rad2deg;\n    } else if (strcmp(name, \"atan\") == 0) {\n        r = atan(x);\n        if (g_deg) r *= rad2deg;\n    } else if (strcmp(name, \"sinh\") == 0) {\n        r = sinh(x);\n    } else if (strcmp(name, \"cosh\") == 0) {\n        r = cosh(x);\n    } else if (strcmp(name, \"tanh\") == 0) {\n        r = tanh(x);\n    } else if (strcmp(name, \"asinh\") == 0) {\n        r = asinh(x);\n    } else if (strcmp(name, \"acosh\") == 0) {\n        if (x < 1.0) { set_err(\"domain\"); return 0.0; }\n        r = acosh(x);\n    } else if (strcmp(name, \"atanh\") == 0) {\n        if (x <= -1.0 || x >= 1.0) { set_err(\"domain\"); return 0.0; }\n        r = atanh(x);\n    } else if (strcmp(name, \"floor\") == 0) {\n        r = floor(x);\n    } else if (strcmp(name, \"ceil\") == 0) {\n        r = ceil(x);\n    } else if (strcmp(name, \"round\") == 0) {\n        r = round(x);\n    } else {\n        set_err(\"syntax\");\n        return 0.0;\n    }\n\n    if (!isfinite(r)) {\n        set_err(\"overflow\");\n        return 0.0;\n    }\n    return r;\n}\n\nstatic double parse_expr(void);\n\nstatic double factorial(double x) {\n    if (x < 0.0 || x != floor(x)) {\n        set_err(\"domain\");\n        return 0.0;\n    }\n    if (x > 170.0) {\n        set_err(\"overflow\");\n        return 0.0;\n    }\n    double r = 1.0;\n    int n = (int)x;\n    for (int i = 2; i <= n; i++) {\n        r *= (double)i;\n    }\n    return finite_or_err(r);\n}\n\nstatic double parse_primary(void) {\n    if (g_err) return 0.0;\n    Token *t = peek();\n    if (t->type == T_NUM) {\n        advance();\n        return t->num;\n    }\n    if (t->type == T_LPAREN) {\n        advance();\n        double v = parse_expr();\n        if (g_err) return 0.0;\n        if (peek()->type != T_RPAREN) {\n            set_err(\"syntax\");\n            return 0.0;\n        }\n        advance();\n        return v;\n    }\n    if (t->type == T_IDENT) {\n        advance();\n        if (is_const_name(t->ident)) {\n            return get_const(t->ident);\n        }\n        if (is_func_name(t->ident)) {\n            if (peek()->type != T_LPAREN) {\n                set_err(\"syntax\");\n                return 0.0;\n            }\n            advance();\n            double arg = parse_expr();\n            if (g_err) return 0.0;\n            if (peek()->type != T_RPAREN) {\n                set_err(\"syntax\");\n                return 0.0;\n            }\n            advance();\n            return apply_func(t->ident, arg);\n        }\n        set_err(\"syntax\");\n        return 0.0;\n    }\n    set_err(\"syntax\");\n    return 0.0;\n}\n\nstatic double parse_postfix(void) {\n    double v = parse_primary();\n    while (!g_err && (peek()->type == T_BANG || peek()->type == T_PERCENT)) {\n        TokType tt = advance()->type;\n        if (tt == T_BANG) {\n            v = factorial(v);\n        } else {\n            v = finite_or_err(v / 100.0);\n        }\n    }\n    return v;\n}\n\nstatic double parse_unary(void);\n\nstatic double parse_power(void) {\n    double base = parse_postfix();\n    if (g_err) return 0.0;\n    if (peek()->type == T_CARET) {\n        advance();\n        double expv = parse_unary();\n        if (g_err) return 0.0;\n        if (base == 0.0 && expv < 0.0) {\n            set_err(\"domain\");\n            return 0.0;\n        }\n        if (base == 0.0 && expv == 0.0) {\n            return 1.0;\n        }\n        if (base < 0.0 && floor(expv) != expv) {\n            set_err(\"domain\");\n            return 0.0;\n        }\n        return finite_or_err(pow(base, expv));\n    }\n    return base;\n}\n\nstatic double parse_unary(void) {\n    if (g_err) return 0.0;\n    TokType tt = peek()->type;\n    if (tt == T_PLUS) {\n        advance();\n        return parse_unary();\n    }\n    if (tt == T_MINUS) {\n        advance();\n        double v = parse_unary();\n        if (g_err) return 0.0;\n        return -v;\n    }\n    return parse_power();\n}\n\nstatic double parse_term(void) {\n    double v = parse_unary();\n    while (!g_err) {\n        TokType tt = peek()->type;\n        if (tt == T_STAR || tt == T_SLASH || tt == T_MOD) {\n            advance();\n            double rhs = parse_unary();\n            if (g_err) return 0.0;\n            if (tt == T_STAR) {\n                v = finite_or_err(v * rhs);\n            } else if (tt == T_SLASH) {\n                if (rhs == 0.0) {\n                    set_err(\"division by zero\");\n                    return 0.0;\n                }\n                v = finite_or_err(v / rhs);\n            } else {\n                if (rhs == 0.0) {\n                    set_err(\"division by zero\");\n                    return 0.0;\n                }\n                v = finite_or_err(fmod(v, rhs));\n            }\n        } else if (tt == T_LPAREN || tt == T_IDENT) {\n            /* implicit multiplication */\n            double rhs = parse_unary();\n            if (g_err) return 0.0;\n            v = finite_or_err(v * rhs);\n        } else {\n            break;\n        }\n    }\n    return v;\n}\n\nstatic double parse_expr(void) {\n    double v = parse_term();\n    while (!g_err) {\n        TokType tt = peek()->type;\n        if (tt == T_PLUS || tt == T_MINUS) {\n            advance();\n            double rhs = parse_term();\n            if (g_err) return 0.0;\n            v = finite_or_err(tt == T_PLUS ? v + rhs : v - rhs);\n        } else {\n            break;\n        }\n    }\n    return v;\n}\n\n/* Evaluate expression. Returns 0 on success, -1 on error (g_err set). */\nstatic int evaluate(const char *expr, int deg, double ans, double *out) {\n    TokList list;\n    g_err = NULL;\n    tokenize(expr, &list);\n    if (g_err) {\n        tok_free(&list);\n        return -1;\n    }\n    g_toks = list.items;\n    g_pos = 0;\n    g_deg = deg;\n    g_ans = ans;\n\n    double v = parse_expr();\n    if (!g_err && peek()->type != T_EOF) {\n        set_err(\"syntax\");\n    }\n    tok_free(&list);\n    if (g_err) return -1;\n    if (!isfinite(v)) {\n        set_err(\"overflow\");\n        return -1;\n    }\n    *out = v;\n    return 0;\n}\n\n/* ---------------- output / CLI ---------------- */\n\nstatic void print_result(double v) {\n    if (v == 0.0) v = 0.0; /* normalize negative zero */\n    printf(\"%.17g\\n\", v);\n}\n\nstatic char *trim(char *s) {\n    while (*s && isspace((unsigned char)*s)) s++;\n    size_t n = strlen(s);\n    while (n > 0 && isspace((unsigned char)s[n - 1])) s[--n] = '\\0';\n    return s;\n}\n\nstatic int parse_ans_value(const char *s, double *out) {\n    char *end = NULL;\n    while (*s && isspace((unsigned char)*s)) s++;\n    if (!*s) return -1;\n    double v = strtod(s, &end);\n    if (end == s) return -1;\n    while (*end && isspace((unsigned char)*end)) end++;\n    if (*end != '\\0') return -1;\n    if (!isfinite(v)) return -1;\n    *out = v;\n    return 0;\n}\n\nstatic int run_stdin(void) {\n    char buf[8192];\n    int deg = 0;\n    double ans = 0.0;\n\n    while (fgets(buf, sizeof(buf), stdin)) {\n        /* strip trailing newline */\n        size_t n = strlen(buf);\n        while (n > 0 && (buf[n - 1] == '\\n' || buf[n - 1] == '\\r')) {\n            buf[--n] = '\\0';\n        }\n        char *line = trim(buf);\n        if (*line == '\\0') break;\n\n        if (*line == '#') {\n            if (strcmp(line, \"#deg\") == 0) {\n                deg = 1;\n            } else if (strcmp(line, \"#rad\") == 0) {\n                deg = 0;\n            } else if (strncmp(line, \"#ans\", 4) == 0 &&\n                       (line[4] == '\\0' || isspace((unsigned char)line[4]))) {\n                double v;\n                if (parse_ans_value(line + 4, &v) == 0) {\n                    ans = v;\n                }\n            }\n            continue;\n        }\n\n        double result;\n        if (evaluate(line, deg, ans, &result) == 0) {\n            ans = result;\n            print_result(result);\n        } else {\n            printf(\"Error: %s\\n\", g_err ? g_err : \"syntax\");\n        }\n        fflush(stdout);\n    }\n    return 0;\n}\n\nint main(int argc, char **argv) {\n    int deg = 0;\n    double ans = 0.0;\n    const char *expr = NULL;\n\n    for (int i = 1; i < argc; i++) {\n        const char *a = argv[i];\n        if (strcmp(a, \"--deg\") == 0) {\n            deg = 1;\n        } else if (strcmp(a, \"--rad\") == 0) {\n            deg = 0;\n        } else if (strcmp(a, \"--ans\") == 0) {\n            if (i + 1 < argc) {\n                double v;\n                if (parse_ans_value(argv[++i], &v) == 0) {\n                    ans = v;\n                } else {\n                    ans = 0.0;\n                }\n            } else {\n                fprintf(stderr, \"Error: syntax\\n\");\n                return 1;\n            }\n        } else if (strcmp(a, \"--help\") == 0 || strcmp(a, \"-h\") == 0) {\n            printf(\"Usage: calc [--deg] [--ans N] <expr>\\n\");\n            return 0;\n        } else if (expr == NULL) {\n            expr = a;\n        } else {\n            fprintf(stderr, \"Error: syntax\\n\");\n            return 1;\n        }\n    }\n\n    if (expr == NULL) {\n        return run_stdin();\n    }\n\n    double result;\n    if (evaluate(expr, deg, ans, &result) != 0) {\n        fprintf(stderr, \"Error: %s\\n\", g_err ? g_err : \"syntax\");\n        return 1;\n    }\n    print_result(result);\n    return 0;\n}\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "c",
      "tio": "c-gcc",
      "local": "c"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "C:\\Users\\LENOVO\\Documents\\Default Project\\implementations\\c\\calc.exe",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "C++",
    "slug": "cpp",
    "status": "done",
    "source": "calc.cpp",
    "sourceText": "// Polycalc — C++17 implementation\n#include <algorithm>\n#include <cmath>\n#include <cstdlib>\n#include <cstring>\n#include <iomanip>\n#include <iostream>\n#include <memory>\n#include <sstream>\n#include <string>\n#include <vector>\n\nnamespace {\n\nconstexpr double PI = 3.141592653589793238462643383279502884;\nconstexpr double E_CONST = 2.718281828459045235360287471352662498;\nconstexpr double TAU = 6.283185307179586476925286766559005768;\nconstexpr double PHI = 1.618033988749894848204586834365638118;\n\nstruct CalcError {\n    const char *kind;\n};\n\n[[noreturn]] void fail(const char *kind) {\n    throw CalcError{kind};\n}\n\ndouble checkFinite(double v) {\n    if (!std::isfinite(v)) fail(\"overflow\");\n    return v;\n}\n\nbool isSpaceChar(char c) {\n    return c == ' ' || c == '\\t' || c == '\\r' || c == '\\n' || c == '\\v' || c == '\\f';\n}\n\nbool isDigitChar(char c) {\n    return c >= '0' && c <= '9';\n}\n\nbool isAlphaChar(char c) {\n    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '_';\n}\n\nbool isAlnumChar(char c) {\n    return isAlphaChar(c) || isDigitChar(c);\n}\n\nbool isConstantName(const std::string &s) {\n    return s == \"pi\" || s == \"e\" || s == \"tau\" || s == \"phi\" || s == \"ans\";\n}\n\nbool isFunctionName(const std::string &s) {\n    static const char *names[] = {\n        \"sqrt\", \"cbrt\", \"abs\", \"ln\", \"log\", \"log2\", \"exp\",\n        \"sin\", \"cos\", \"tan\", \"asin\", \"acos\", \"atan\",\n        \"sinh\", \"cosh\", \"tanh\", \"asinh\", \"acosh\", \"atanh\",\n        \"floor\", \"ceil\", \"round\"\n    };\n    for (const char *n : names) {\n        if (s == n) return true;\n    }\n    return false;\n}\n\n/* ---------------- tokenizer ---------------- */\n\nenum class TokType {\n    Num, Ident, Plus, Minus, Star, Slash, Caret,\n    LParen, RParen, Bang, Percent, End\n};\n\nstruct Token {\n    TokType type;\n    double num = 0.0;\n    std::string text;\n};\n\nstd::vector<Token> tokenize(const std::string &src) {\n    std::vector<Token> out;\n    size_t i = 0;\n    const size_t n = src.size();\n\n    while (i < n) {\n        char c = src[i];\n        if (isSpaceChar(c)) {\n            ++i;\n            continue;\n        }\n\n        if (isDigitChar(c) || (c == '.' && i + 1 < n && isDigitChar(src[i + 1]))) {\n            size_t start = i;\n            while (i < n && isDigitChar(src[i])) ++i;\n            if (i < n && src[i] == '.') {\n                ++i;\n                while (i < n && isDigitChar(src[i])) ++i;\n            }\n            // Exponent: e/E followed by optional sign and at least one digit.\n            if (i < n && (src[i] == 'e' || src[i] == 'E')) {\n                size_t j = i + 1;\n                if (j < n && (src[j] == '+' || src[j] == '-')) ++j;\n                if (j < n && isDigitChar(src[j])) {\n                    i = j;\n                    while (i < n && isDigitChar(src[i])) ++i;\n                }\n            }\n            std::string text = src.substr(start, i - start);\n            char *endp = nullptr;\n            double val = std::strtod(text.c_str(), &endp);\n            if (endp == text.c_str()) fail(\"syntax\");\n            Token t;\n            t.type = TokType::Num;\n            t.num = val;\n            out.push_back(t);\n            continue;\n        }\n\n        if (isAlphaChar(c)) {\n            size_t start = i;\n            while (i < n && isAlnumChar(src[i])) ++i;\n            Token t;\n            t.type = TokType::Ident;\n            t.text = src.substr(start, i - start);\n            out.push_back(t);\n            continue;\n        }\n\n        TokType type;\n        switch (c) {\n            case '+': type = TokType::Plus; break;\n            case '-': type = TokType::Minus; break;\n            case '*': type = TokType::Star; break;\n            case '/': type = TokType::Slash; break;\n            case '^': type = TokType::Caret; break;\n            case '(': type = TokType::LParen; break;\n            case ')': type = TokType::RParen; break;\n            case '!': type = TokType::Bang; break;\n            case '%': type = TokType::Percent; break;\n            default: fail(\"syntax\");\n        }\n        ++i;\n        Token t;\n        t.type = type;\n        out.push_back(t);\n    }\n\n    Token endTok;\n    endTok.type = TokType::End;\n    out.push_back(endTok);\n    return out;\n}\n\n/* ---------------- AST ---------------- */\n\nenum class NodeKind { Number, Const, Unary, Binary, Postfix, Call };\n\nstruct Node {\n    NodeKind kind;\n    double value = 0.0;\n    char op = 0;\n    std::string name;\n    std::unique_ptr<Node> left;\n    std::unique_ptr<Node> right;\n};\n\nusing NodePtr = std::unique_ptr<Node>;\n\nNodePtr makeNode(NodeKind kind) {\n    NodePtr n(new Node());\n    n->kind = kind;\n    return n;\n}\n\n/* ---------------- parser ---------------- */\n\nclass Parser {\npublic:\n    explicit Parser(std::vector<Token> tokens) : toks_(std::move(tokens)), pos_(0) {}\n\n    NodePtr parse() {\n        if (cur().type == TokType::End) fail(\"syntax\");\n        NodePtr node = parseExpr();\n        if (cur().type != TokType::End) fail(\"syntax\");\n        return node;\n    }\n\nprivate:\n    std::vector<Token> toks_;\n    size_t pos_;\n\n    const Token &cur() const { return toks_[pos_]; }\n    const Token &prev() const { return toks_[pos_ - 1]; }\n\n    bool endsValue(const Token &t) const {\n        if (t.type == TokType::Num || t.type == TokType::RParen) return true;\n        if (t.type == TokType::Ident && isConstantName(t.text)) return true;\n        return false;\n    }\n\n    NodePtr parseExpr() {\n        NodePtr left = parseTerm();\n        while (cur().type == TokType::Plus || cur().type == TokType::Minus) {\n            char op = (cur().type == TokType::Plus) ? '+' : '-';\n            ++pos_;\n            NodePtr right = parseTerm();\n            NodePtr node = makeNode(NodeKind::Binary);\n            node->op = op;\n            node->left = std::move(left);\n            node->right = std::move(right);\n            left = std::move(node);\n        }\n        return left;\n    }\n\n    NodePtr parseTerm() {\n        NodePtr left = parseUnary();\n        for (;;) {\n            TokType tt = cur().type;\n            if (tt == TokType::Star || tt == TokType::Slash) {\n                char op = (tt == TokType::Star) ? '*' : '/';\n                ++pos_;\n                NodePtr right = parseUnary();\n                NodePtr node = makeNode(NodeKind::Binary);\n                node->op = op;\n                node->left = std::move(left);\n                node->right = std::move(right);\n                left = std::move(node);\n                continue;\n            }\n            if (tt == TokType::Ident && cur().text == \"mod\") {\n                ++pos_;\n                NodePtr right = parseUnary();\n                NodePtr node = makeNode(NodeKind::Binary);\n                node->op = 'm';\n                node->left = std::move(left);\n                node->right = std::move(right);\n                left = std::move(node);\n                continue;\n            }\n            // Implicit multiplication: left ends with number/constant/) and\n            // right starts with constant/function/(.\n            if ((tt == TokType::LParen || tt == TokType::Ident) && endsValue(prev())) {\n                NodePtr right = parseUnary();\n                NodePtr node = makeNode(NodeKind::Binary);\n                node->op = '*';\n                node->left = std::move(left);\n                node->right = std::move(right);\n                left = std::move(node);\n                continue;\n            }\n            break;\n        }\n        return left;\n    }\n\n    NodePtr parseUnary() {\n        if (cur().type == TokType::Plus || cur().type == TokType::Minus) {\n            char op = (cur().type == TokType::Plus) ? '+' : '-';\n            ++pos_;\n            NodePtr operand = parseUnary();\n            NodePtr node = makeNode(NodeKind::Unary);\n            node->op = op;\n            node->left = std::move(operand);\n            return node;\n        }\n        return parsePower();\n    }\n\n    NodePtr parsePower() {\n        NodePtr base = parsePostfix();\n        if (cur().type == TokType::Caret) {\n            ++pos_;\n            NodePtr exponent = parseUnary();\n            NodePtr node = makeNode(NodeKind::Binary);\n            node->op = '^';\n            node->left = std::move(base);\n            node->right = std::move(exponent);\n            return node;\n        }\n        return base;\n    }\n\n    NodePtr parsePostfix() {\n        NodePtr node = parsePrimary();\n        while (cur().type == TokType::Bang || cur().type == TokType::Percent) {\n            char op = (cur().type == TokType::Bang) ? '!' : '%';\n            ++pos_;\n            NodePtr p = makeNode(NodeKind::Postfix);\n            p->op = op;\n            p->left = std::move(node);\n            node = std::move(p);\n        }\n        return node;\n    }\n\n    NodePtr parsePrimary() {\n        const Token &t = cur();\n        if (t.type == TokType::Num) {\n            ++pos_;\n            NodePtr node = makeNode(NodeKind::Number);\n            node->value = t.num;\n            return node;\n        }\n        if (t.type == TokType::LParen) {\n            ++pos_;\n            NodePtr inner = parseExpr();\n            if (cur().type != TokType::RParen) fail(\"syntax\");\n            ++pos_;\n            return inner;\n        }\n        if (t.type == TokType::Ident) {\n            std::string name = t.text;\n            ++pos_;\n            if (isConstantName(name)) {\n                NodePtr node = makeNode(NodeKind::Const);\n                node->name = name;\n                return node;\n            }\n            if (isFunctionName(name)) {\n                if (cur().type != TokType::LParen) fail(\"syntax\");\n                ++pos_;\n                NodePtr arg = parseExpr();\n                if (cur().type != TokType::RParen) fail(\"syntax\");\n                ++pos_;\n                NodePtr node = makeNode(NodeKind::Call);\n                node->name = name;\n                node->left = std::move(arg);\n                return node;\n            }\n            fail(\"syntax\");\n        }\n        fail(\"syntax\");\n    }\n};\n\n/* ---------------- evaluator ---------------- */\n\nstruct EvalContext {\n    bool deg = false;\n    double ans = 0.0;\n};\n\ndouble applyFunction(const std::string &name, double x, const EvalContext &ctx) {\n    const double degToRad = PI / 180.0;\n    const double radToDeg = 180.0 / PI;\n\n    if (name == \"sqrt\") {\n        if (x < 0.0) fail(\"domain\");\n        return std::sqrt(x);\n    }\n    if (name == \"cbrt\") return std::cbrt(x);\n    if (name == \"abs\") return std::fabs(x);\n    if (name == \"ln\") {\n        if (x <= 0.0) fail(\"domain\");\n        return std::log(x);\n    }\n    if (name == \"log\") {\n        if (x <= 0.0) fail(\"domain\");\n        return std::log10(x);\n    }\n    if (name == \"log2\") {\n        if (x <= 0.0) fail(\"domain\");\n        return std::log2(x);\n    }\n    if (name == \"exp\") return std::exp(x);\n    if (name == \"sin\") return std::sin(ctx.deg ? x * degToRad : x);\n    if (name == \"cos\") return std::cos(ctx.deg ? x * degToRad : x);\n    if (name == \"tan\") return std::tan(ctx.deg ? x * degToRad : x);\n    if (name == \"asin\") {\n        if (x < -1.0 || x > 1.0) fail(\"domain\");\n        double r = std::asin(x);\n        return ctx.deg ? r * radToDeg : r;\n    }\n    if (name == \"acos\") {\n        if (x < -1.0 || x > 1.0) fail(\"domain\");\n        double r = std::acos(x);\n        return ctx.deg ? r * radToDeg : r;\n    }\n    if (name == \"atan\") {\n        double r = std::atan(x);\n        return ctx.deg ? r * radToDeg : r;\n    }\n    if (name == \"sinh\") return std::sinh(x);\n    if (name == \"cosh\") return std::cosh(x);\n    if (name == \"tanh\") return std::tanh(x);\n    if (name == \"asinh\") return std::asinh(x);\n    if (name == \"acosh\") {\n        if (x < 1.0) fail(\"domain\");\n        return std::acosh(x);\n    }\n    if (name == \"atanh\") {\n        if (x <= -1.0 || x >= 1.0) fail(\"domain\");\n        return std::atanh(x);\n    }\n    if (name == \"floor\") return std::floor(x);\n    if (name == \"ceil\") return std::ceil(x);\n    if (name == \"round\") return std::round(x);\n    fail(\"syntax\");\n}\n\ndouble eval(const Node *node, const EvalContext &ctx) {\n    switch (node->kind) {\n        case NodeKind::Number:\n            return checkFinite(node->value);\n\n        case NodeKind::Const: {\n            if (node->name == \"pi\") return PI;\n            if (node->name == \"e\") return E_CONST;\n            if (node->name == \"tau\") return TAU;\n            if (node->name == \"phi\") return PHI;\n            if (node->name == \"ans\") return ctx.ans;\n            fail(\"syntax\");\n        }\n\n        case NodeKind::Unary: {\n            double v = eval(node->left.get(), ctx);\n            if (node->op == '-') v = -v;\n            return checkFinite(v);\n        }\n\n        case NodeKind::Postfix: {\n            double v = eval(node->left.get(), ctx);\n            if (node->op == '%') {\n                return checkFinite(v / 100.0);\n            }\n            if (node->op == '!') {\n                if (v < 0.0 || v != std::floor(v)) fail(\"domain\");\n                if (v > 170.0) fail(\"overflow\");\n                double r = 1.0;\n                int n = static_cast<int>(v);\n                for (int i = 2; i <= n; ++i) r *= static_cast<double>(i);\n                return checkFinite(r);\n            }\n            fail(\"syntax\");\n        }\n\n        case NodeKind::Binary: {\n            double a = eval(node->left.get(), ctx);\n            double b = eval(node->right.get(), ctx);\n            char op = node->op;\n            if (op == '+') return checkFinite(a + b);\n            if (op == '-') return checkFinite(a - b);\n            if (op == '*') return checkFinite(a * b);\n            if (op == '/') {\n                if (b == 0.0) fail(\"division by zero\");\n                return checkFinite(a / b);\n            }\n            if (op == 'm') {\n                if (b == 0.0) fail(\"division by zero\");\n                return checkFinite(std::fmod(a, b));\n            }\n            if (op == '^') {\n                if (a == 0.0 && b < 0.0) fail(\"domain\");\n                if (a < 0.0 && std::floor(b) != b) fail(\"domain\");\n                return checkFinite(std::pow(a, b));\n            }\n            fail(\"syntax\");\n        }\n\n        case NodeKind::Call: {\n            double arg = eval(node->left.get(), ctx);\n            double r = applyFunction(node->name, arg, ctx);\n            return checkFinite(r);\n        }\n    }\n    fail(\"syntax\");\n}\n\n/* ---------------- helpers ---------------- */\n\nstd::string formatResult(double v) {\n    if (v == 0.0) v = 0.0; // normalize negative zero\n    std::ostringstream oss;\n    oss << std::setprecision(17) << v;\n    return oss.str();\n}\n\nbool parseNumberString(const std::string &s, double &out) {\n    size_t a = 0, b = s.size();\n    while (a < b && isSpaceChar(s[a])) ++a;\n    while (b > a && isSpaceChar(s[b - 1])) --b;\n    if (a == b) return false;\n    std::string trimmed = s.substr(a, b - a);\n    char *endp = nullptr;\n    double v = std::strtod(trimmed.c_str(), &endp);\n    if (endp != trimmed.c_str() + trimmed.size()) return false;\n    if (!std::isfinite(v)) return false;\n    out = v;\n    return true;\n}\n\ndouble evaluateExpression(const std::string &expr, const EvalContext &ctx) {\n    std::vector<Token> tokens = tokenize(expr);\n    Parser parser(std::move(tokens));\n    NodePtr ast = parser.parse();\n    return eval(ast.get(), ctx);\n}\n\nint runSingle(const std::string &expr, const EvalContext &ctx) {\n    try {\n        double result = evaluateExpression(expr, ctx);\n        std::cout << formatResult(result) << \"\\n\";\n        return 0;\n    } catch (const CalcError &e) {\n        std::cerr << \"Error: \" << e.kind << \"\\n\";\n        return 1;\n    }\n}\n\nint runStdin(EvalContext ctx) {\n    std::string line;\n    while (std::getline(std::cin, line)) {\n        size_t a = 0, b = line.size();\n        while (a < b && isSpaceChar(line[a])) ++a;\n        while (b > a && isSpaceChar(line[b - 1])) --b;\n        if (a == b) break; // blank line terminates session\n        std::string trimmed = line.substr(a, b - a);\n\n        if (!trimmed.empty() && trimmed[0] == '#') {\n            if (trimmed == \"#deg\") {\n                ctx.deg = true;\n            } else if (trimmed == \"#rad\") {\n                ctx.deg = false;\n            } else if (trimmed.rfind(\"#ans\", 0) == 0 &&\n                       (trimmed.size() == 4 || isSpaceChar(trimmed[4]))) {\n                double v = 0.0;\n                if (parseNumberString(trimmed.substr(4), v)) ctx.ans = v;\n            }\n            continue; // directives produce no output\n        }\n\n        try {\n            double result = evaluateExpression(trimmed, ctx);\n            std::cout << formatResult(result) << \"\\n\";\n            ctx.ans = result;\n        } catch (const CalcError &e) {\n            std::cout << \"Error: \" << e.kind << \"\\n\";\n        }\n    }\n    return 0;\n}\n\n} // namespace\n\nint main(int argc, char **argv) {\n    EvalContext ctx;\n    bool hasExpr = false;\n    std::string expr;\n\n    for (int i = 1; i < argc; ++i) {\n        std::string arg = argv[i];\n        if (arg == \"--deg\") {\n            ctx.deg = true;\n        } else if (arg == \"--rad\") {\n            ctx.deg = false;\n        } else if (arg == \"--ans\") {\n            if (i + 1 >= argc) {\n                std::cerr << \"Error: syntax\\n\";\n                return 1;\n            }\n            double v = 0.0;\n            if (!parseNumberString(argv[++i], v)) {\n                std::cerr << \"Error: syntax\\n\";\n                return 1;\n            }\n            ctx.ans = v;\n        } else if (arg == \"--help\" || arg == \"-h\") {\n            std::cout << \"Usage: calc [--deg] [--ans <number>] [expression]\\n\";\n            return 0;\n        } else {\n            if (hasExpr) {\n                std::cerr << \"Error: syntax\\n\";\n                return 1;\n            }\n            expr = arg;\n            hasExpr = true;\n        }\n    }\n\n    if (!hasExpr) {\n        return runStdin(ctx);\n    }\n    return runSingle(expr, ctx);\n}\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "c++",
      "tio": "cpp-gcc",
      "local": "cpp"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "C:\\Users\\LENOVO\\Documents\\Default Project\\implementations\\cpp\\calc.exe",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "C#",
    "slug": "csharp",
    "status": "done",
    "source": "Program.cs",
    "sourceText": "using System;\nusing System.Collections.Generic;\nusing System.Globalization;\nusing System.IO;\n\nnamespace Polycalc\n{\n    public sealed class CalcException : Exception\n    {\n        public string Kind { get; }\n\n        public CalcException(string kind) : base(kind)\n        {\n            Kind = kind;\n        }\n    }\n\n    internal enum TokType\n    {\n        Number,\n        Ident,\n        Plus,\n        Minus,\n        Star,\n        Slash,\n        Caret,\n        Bang,\n        Percent,\n        LParen,\n        RParen,\n        Eof\n    }\n\n    internal readonly struct Token\n    {\n        public TokType Type { get; }\n        public string Text { get; }\n        public double Value { get; }\n\n        public Token(TokType type, string text, double value = 0.0)\n        {\n            Type = type;\n            Text = text;\n            Value = value;\n        }\n    }\n\n    internal static class Tokenizer\n    {\n        private static bool IsDigit(char c) => c >= '0' && c <= '9';\n\n        private static bool IsLetter(char c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');\n\n        public static List<Token> Tokenize(string s)\n        {\n            var tokens = new List<Token>();\n            int i = 0;\n            int n = s.Length;\n\n            while (i < n)\n            {\n                char c = s[i];\n\n                if (char.IsWhiteSpace(c))\n                {\n                    i++;\n                    continue;\n                }\n\n                if (IsDigit(c) || (c == '.' && i + 1 < n && IsDigit(s[i + 1])))\n                {\n                    int start = i;\n                    while (i < n && IsDigit(s[i])) i++;\n                    if (i < n && s[i] == '.')\n                    {\n                        i++;\n                        while (i < n && IsDigit(s[i])) i++;\n                    }\n\n                    // Exponent only when followed by optional sign and at least one digit.\n                    if (i < n && (s[i] == 'e' || s[i] == 'E'))\n                    {\n                        int j = i + 1;\n                        if (j < n && (s[j] == '+' || s[j] == '-')) j++;\n                        if (j < n && IsDigit(s[j]))\n                        {\n                            i = j;\n                            while (i < n && IsDigit(s[i])) i++;\n                        }\n                    }\n\n                    string text = s.Substring(start, i - start);\n                    if (!double.TryParse(text, NumberStyles.Float, CultureInfo.InvariantCulture, out double value))\n                    {\n                        throw new CalcException(\"syntax\");\n                    }\n                    tokens.Add(new Token(TokType.Number, text, value));\n                    continue;\n                }\n\n                if (IsLetter(c))\n                {\n                    int start = i;\n                    i++;\n                    while (i < n && (IsLetter(s[i]) || IsDigit(s[i]))) i++;\n                    tokens.Add(new Token(TokType.Ident, s.Substring(start, i - start)));\n                    continue;\n                }\n\n                switch (c)\n                {\n                    case '+': tokens.Add(new Token(TokType.Plus, \"+\")); i++; continue;\n                    case '-': tokens.Add(new Token(TokType.Minus, \"-\")); i++; continue;\n                    case '*': tokens.Add(new Token(TokType.Star, \"*\")); i++; continue;\n                    case '/': tokens.Add(new Token(TokType.Slash, \"/\")); i++; continue;\n                    case '^': tokens.Add(new Token(TokType.Caret, \"^\")); i++; continue;\n                    case '!': tokens.Add(new Token(TokType.Bang, \"!\")); i++; continue;\n                    case '%': tokens.Add(new Token(TokType.Percent, \"%\")); i++; continue;\n                    case '(': tokens.Add(new Token(TokType.LParen, \"(\")); i++; continue;\n                    case ')': tokens.Add(new Token(TokType.RParen, \")\")); i++; continue;\n                    default:\n                        throw new CalcException(\"syntax\");\n                }\n            }\n\n            tokens.Add(new Token(TokType.Eof, \"\"));\n            return tokens;\n        }\n    }\n\n    internal sealed class EvalContext\n    {\n        public bool Deg { get; set; }\n        public double Ans { get; set; }\n    }\n\n    internal abstract class Node\n    {\n        public abstract double Eval(EvalContext ctx);\n    }\n\n    internal sealed class NumberNode : Node\n    {\n        private readonly double _value;\n\n        public NumberNode(double value)\n        {\n            _value = value;\n        }\n\n        public override double Eval(EvalContext ctx) => CalcMath.Check(_value);\n    }\n\n    internal sealed class ConstNode : Node\n    {\n        private readonly string _name;\n\n        public ConstNode(string name)\n        {\n            _name = name;\n        }\n\n        public override double Eval(EvalContext ctx)\n        {\n            switch (_name)\n            {\n                case \"pi\": return Math.PI;\n                case \"e\": return Math.E;\n                case \"tau\": return Math.Tau;\n                case \"phi\": return (1.0 + Math.Sqrt(5.0)) / 2.0;\n                case \"ans\": return ctx.Ans;\n                default: throw new CalcException(\"syntax\");\n            }\n        }\n    }\n\n    internal sealed class UnaryNode : Node\n    {\n        private readonly char _op;\n        private readonly Node _child;\n\n        public UnaryNode(char op, Node child)\n        {\n            _op = op;\n            _child = child;\n        }\n\n        public override double Eval(EvalContext ctx)\n        {\n            double v = _child.Eval(ctx);\n            if (_op == '-') return CalcMath.Check(-v);\n            return v;\n        }\n    }\n\n    internal sealed class BinaryNode : Node\n    {\n        private readonly string _op;\n        private readonly Node _left;\n        private readonly Node _right;\n\n        public BinaryNode(string op, Node left, Node right)\n        {\n            _op = op;\n            _left = left;\n            _right = right;\n        }\n\n        public override double Eval(EvalContext ctx)\n        {\n            double a = _left.Eval(ctx);\n            double b = _right.Eval(ctx);\n\n            switch (_op)\n            {\n                case \"+\": return CalcMath.Check(a + b);\n                case \"-\": return CalcMath.Check(a - b);\n                case \"*\": return CalcMath.Check(a * b);\n                case \"/\":\n                    if (b == 0.0) throw new CalcException(\"division by zero\");\n                    return CalcMath.Check(a / b);\n                case \"mod\":\n                    if (b == 0.0) throw new CalcException(\"division by zero\");\n                    return CalcMath.Check(a % b);\n                case \"^\":\n                    if (a == 0.0)\n                    {\n                        if (b == 0.0) return 1.0;\n                        if (b < 0.0) throw new CalcException(\"domain\");\n                    }\n                    if (a < 0.0 && Math.Floor(b) != b) throw new CalcException(\"domain\");\n                    return CalcMath.Check(Math.Pow(a, b));\n                default:\n                    throw new CalcException(\"syntax\");\n            }\n        }\n    }\n\n    internal sealed class PostfixNode : Node\n    {\n        private readonly char _op;\n        private readonly Node _child;\n\n        public PostfixNode(char op, Node child)\n        {\n            _op = op;\n            _child = child;\n        }\n\n        public override double Eval(EvalContext ctx)\n        {\n            double v = _child.Eval(ctx);\n\n            if (_op == '%')\n            {\n                return CalcMath.Check(v / 100.0);\n            }\n\n            // factorial\n            if (v < 0.0 || v != Math.Floor(v))\n            {\n                throw new CalcException(\"domain\");\n            }\n            if (v > 170.0)\n            {\n                throw new CalcException(\"overflow\");\n            }\n            double result = 1.0;\n            int n = (int)v;\n            for (int k = 2; k <= n; k++)\n            {\n                result *= k;\n            }\n            return CalcMath.Check(result);\n        }\n    }\n\n    internal sealed class FuncNode : Node\n    {\n        private readonly string _name;\n        private readonly Node _arg;\n\n        public FuncNode(string name, Node arg)\n        {\n            _name = name;\n            _arg = arg;\n        }\n\n        private static double ToRad(double v, EvalContext ctx)\n        {\n            return ctx.Deg ? v * Math.PI / 180.0 : v;\n        }\n\n        private static double FromRad(double v, EvalContext ctx)\n        {\n            return ctx.Deg ? v * 180.0 / Math.PI : v;\n        }\n\n        public override double Eval(EvalContext ctx)\n        {\n            double v = _arg.Eval(ctx);\n\n            switch (_name)\n            {\n                case \"sqrt\":\n                    if (v < 0.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(Math.Sqrt(v));\n                case \"cbrt\":\n                    return CalcMath.Check(Math.Cbrt(v));\n                case \"abs\":\n                    return CalcMath.Check(Math.Abs(v));\n                case \"ln\":\n                    if (v <= 0.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(Math.Log(v));\n                case \"log\":\n                    if (v <= 0.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(Math.Log10(v));\n                case \"log2\":\n                    if (v <= 0.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(Math.Log2(v));\n                case \"exp\":\n                    return CalcMath.Check(Math.Exp(v));\n                case \"sin\":\n                    return CalcMath.Check(Math.Sin(ToRad(v, ctx)));\n                case \"cos\":\n                    return CalcMath.Check(Math.Cos(ToRad(v, ctx)));\n                case \"tan\":\n                    return CalcMath.Check(Math.Tan(ToRad(v, ctx)));\n                case \"asin\":\n                    if (v < -1.0 || v > 1.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(FromRad(Math.Asin(v), ctx));\n                case \"acos\":\n                    if (v < -1.0 || v > 1.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(FromRad(Math.Acos(v), ctx));\n                case \"atan\":\n                    return CalcMath.Check(FromRad(Math.Atan(v), ctx));\n                case \"sinh\":\n                    return CalcMath.Check(Math.Sinh(v));\n                case \"cosh\":\n                    return CalcMath.Check(Math.Cosh(v));\n                case \"tanh\":\n                    return CalcMath.Check(Math.Tanh(v));\n                case \"asinh\":\n                    return CalcMath.Check(Math.Asinh(v));\n                case \"acosh\":\n                    if (v < 1.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(Math.Acosh(v));\n                case \"atanh\":\n                    if (v <= -1.0 || v >= 1.0) throw new CalcException(\"domain\");\n                    return CalcMath.Check(Math.Atanh(v));\n                case \"floor\":\n                    return CalcMath.Check(Math.Floor(v));\n                case \"ceil\":\n                    return CalcMath.Check(Math.Ceiling(v));\n                case \"round\":\n                    return CalcMath.Check(Math.Round(v, MidpointRounding.AwayFromZero));\n                default:\n                    throw new CalcException(\"syntax\");\n            }\n        }\n    }\n\n    internal sealed class Parser\n    {\n        private static readonly HashSet<string> Constants = new HashSet<string>\n        {\n            \"pi\", \"e\", \"tau\", \"phi\", \"ans\"\n        };\n\n        private static readonly HashSet<string> Functions = new HashSet<string>\n        {\n            \"sqrt\", \"cbrt\", \"abs\", \"ln\", \"log\", \"log2\", \"exp\",\n            \"sin\", \"cos\", \"tan\", \"asin\", \"acos\", \"atan\",\n            \"sinh\", \"cosh\", \"tanh\", \"asinh\", \"acosh\", \"atanh\",\n            \"floor\", \"ceil\", \"round\"\n        };\n\n        private readonly List<Token> _tokens;\n        private int _pos;\n\n        public Parser(List<Token> tokens)\n        {\n            _tokens = tokens;\n        }\n\n        private Token Cur => _tokens[_pos];\n\n        private void Advance() => _pos++;\n\n        private static CalcException Syntax() => new CalcException(\"syntax\");\n\n        private bool IsImplicitStart(Token t)\n        {\n            if (t.Type == TokType.LParen) return true;\n            if (t.Type == TokType.Ident)\n            {\n                if (t.Text == \"mod\") return false;\n                return Constants.Contains(t.Text) || Functions.Contains(t.Text);\n            }\n            return false;\n        }\n\n        public Node Parse()\n        {\n            if (Cur.Type == TokType.Eof) throw Syntax();\n            Node expr = ParseExpr();\n            if (Cur.Type != TokType.Eof) throw Syntax();\n            return expr;\n        }\n\n        private Node ParseExpr()\n        {\n            Node left = ParseTerm();\n            while (Cur.Type == TokType.Plus || Cur.Type == TokType.Minus)\n            {\n                string op = Cur.Type == TokType.Plus ? \"+\" : \"-\";\n                Advance();\n                Node right = ParseTerm();\n                left = new BinaryNode(op, left, right);\n            }\n            return left;\n        }\n\n        private Node ParseTerm()\n        {\n            Node left = ParseUnary();\n            while (true)\n            {\n                if (Cur.Type == TokType.Star)\n                {\n                    Advance();\n                    left = new BinaryNode(\"*\", left, ParseUnary());\n                }\n                else if (Cur.Type == TokType.Slash)\n                {\n                    Advance();\n                    left = new BinaryNode(\"/\", left, ParseUnary());\n                }\n                else if (Cur.Type == TokType.Ident && Cur.Text == \"mod\")\n                {\n                    Advance();\n                    left = new BinaryNode(\"mod\", left, ParseUnary());\n                }\n                else if (IsImplicitStart(Cur))\n                {\n                    left = new BinaryNode(\"*\", left, ParseUnary());\n                }\n                else\n                {\n                    break;\n                }\n            }\n            return left;\n        }\n\n        private Node ParseUnary()\n        {\n            if (Cur.Type == TokType.Plus)\n            {\n                Advance();\n                return new UnaryNode('+', ParseUnary());\n            }\n            if (Cur.Type == TokType.Minus)\n            {\n                Advance();\n                return new UnaryNode('-', ParseUnary());\n            }\n            return ParsePower();\n        }\n\n        private Node ParsePower()\n        {\n            Node left = ParsePostfix();\n            if (Cur.Type == TokType.Caret)\n            {\n                Advance();\n                Node right = ParseUnary();\n                return new BinaryNode(\"^\", left, right);\n            }\n            return left;\n        }\n\n        private Node ParsePostfix()\n        {\n            Node node = ParsePrimary();\n            while (Cur.Type == TokType.Bang || Cur.Type == TokType.Percent)\n            {\n                char op = Cur.Type == TokType.Bang ? '!' : '%';\n                Advance();\n                node = new PostfixNode(op, node);\n            }\n            return node;\n        }\n\n        private Node ParsePrimary()\n        {\n            if (Cur.Type == TokType.Number)\n            {\n                double v = Cur.Value;\n                Advance();\n                return new NumberNode(v);\n            }\n\n            if (Cur.Type == TokType.LParen)\n            {\n                Advance();\n                Node inner = ParseExpr();\n                if (Cur.Type != TokType.RParen) throw Syntax();\n                Advance();\n                return inner;\n            }\n\n            if (Cur.Type == TokType.Ident)\n            {\n                string name = Cur.Text;\n                if (Constants.Contains(name))\n                {\n                    Advance();\n                    return new ConstNode(name);\n                }\n                if (Functions.Contains(name))\n                {\n                    Advance();\n                    if (Cur.Type != TokType.LParen) throw Syntax();\n                    Advance();\n                    Node arg = ParseExpr();\n                    if (Cur.Type != TokType.RParen) throw Syntax();\n                    Advance();\n                    return new FuncNode(name, arg);\n                }\n                throw Syntax();\n            }\n\n            throw Syntax();\n        }\n    }\n\n    internal static class CalcMath\n    {\n        internal static double Check(double v)\n        {\n            if (double.IsNaN(v) || double.IsInfinity(v))\n            {\n                throw new CalcException(\"overflow\");\n            }\n            if (v == 0.0) return 0.0;\n            return v;\n        }\n    }\n\n    public static class Program\n    {\n        private static double Evaluate(string expr, bool deg, double ans)\n        {\n            List<Token> tokens = Tokenizer.Tokenize(expr);\n            var parser = new Parser(tokens);\n            Node root = parser.Parse();\n            var ctx = new EvalContext { Deg = deg, Ans = ans };\n            double result = root.Eval(ctx);\n            return CalcMath.Check(result);\n        }\n\n        private static string Format(double v)\n        {\n            if (v == 0.0) return \"0\";\n            return v.ToString(\"R\", CultureInfo.InvariantCulture);\n        }\n\n        private static bool TryParseNumber(string s, out double value)\n        {\n            return double.TryParse(s, NumberStyles.Float, CultureInfo.InvariantCulture, out value);\n        }\n\n        private static int RunStdin(bool deg, double ans)\n        {\n            string? line;\n            while ((line = Console.In.ReadLine()) != null)\n            {\n                string trimmed = line.Trim();\n                if (trimmed.Length == 0) break;\n\n                if (trimmed.StartsWith(\"#\", StringComparison.Ordinal))\n                {\n                    string[] parts = trimmed.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);\n                    if (parts.Length == 0) continue;\n                    if (parts[0] == \"#deg\")\n                    {\n                        deg = true;\n                    }\n                    else if (parts[0] == \"#rad\")\n                    {\n                        deg = false;\n                    }\n                    else if (parts[0] == \"#ans\")\n                    {\n                        if (parts.Length >= 2 && TryParseNumber(parts[1], out double v))\n                        {\n                            ans = v;\n                        }\n                    }\n                    continue;\n                }\n\n                try\n                {\n                    double result = Evaluate(trimmed, deg, ans);\n                    Console.WriteLine(Format(result));\n                    ans = result;\n                }\n                catch (CalcException ex)\n                {\n                    Console.WriteLine(\"Error: \" + ex.Kind);\n                }\n            }\n            return 0;\n        }\n\n        public static int Main(string[] args)\n        {\n            bool deg = false;\n            double ans = 0.0;\n            string? expr = null;\n            bool hasExpr = false;\n            bool showHelp = false;\n\n            for (int i = 0; i < args.Length; i++)\n            {\n                string a = args[i];\n                if (a == \"--deg\")\n                {\n                    deg = true;\n                }\n                else if (a == \"--rad\")\n                {\n                    deg = false;\n                }\n                else if (a == \"--ans\")\n                {\n                    if (i + 1 >= args.Length)\n                    {\n                        Console.Error.WriteLine(\"Error: syntax\");\n                        return 1;\n                    }\n                    string s = args[++i];\n                    if (!TryParseNumber(s, out ans))\n                    {\n                        Console.Error.WriteLine(\"Error: syntax\");\n                        return 1;\n                    }\n                }\n                else if (a == \"--help\" || a == \"-h\")\n                {\n                    showHelp = true;\n                }\n                else\n                {\n                    if (hasExpr)\n                    {\n                        Console.Error.WriteLine(\"Error: syntax\");\n                        return 1;\n                    }\n                    expr = a;\n                    hasExpr = true;\n                }\n            }\n\n            if (showHelp && !hasExpr)\n            {\n                Console.WriteLine(\"Usage: calc [--deg] [--rad] [--ans N] [expr]\");\n                return 0;\n            }\n\n            if (!hasExpr)\n            {\n                return RunStdin(deg, ans);\n            }\n\n            try\n            {\n                double result = Evaluate(expr!, deg, ans);\n                Console.WriteLine(Format(result));\n                return 0;\n            }\n            catch (CalcException ex)\n            {\n                Console.Error.WriteLine(\"Error: \" + ex.Kind);\n                return 1;\n            }\n        }\n    }\n}\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "csharp",
      "tio": "cs-core",
      "local": "csharp"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "dotnet out/calc.dll",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "F#",
    "slug": "fsharp",
    "status": "done",
    "source": "Calc.fs",
    "sourceText": "module Polycalc.Calc\n\nopen System\nopen System.Globalization\n\n/// The four error kinds defined by the Polycalc spec.\ntype ErrorKind =\n    | Syntax\n    | DivisionByZero\n    | Domain\n    | Overflow\n\nexception CalcException of ErrorKind\n\nlet errorKindText =\n    function\n    | Syntax -> \"syntax\"\n    | DivisionByZero -> \"division by zero\"\n    | Domain -> \"domain\"\n    | Overflow -> \"overflow\"\n\ntype TokenKind =\n    | Number of float\n    | Ident of string\n    | Plus\n    | Minus\n    | Star\n    | Slash\n    | Caret\n    | Bang\n    | Percent\n    | LParen\n    | RParen\n    | Eof\n\ntype Expr =\n    | Literal of float\n    | Constant of string\n    | Unary of char * Expr\n    | Binary of string * Expr * Expr\n    | Postfix of char * Expr\n    | Call of string * Expr\n\ntype EvalContext =\n    { Deg: bool\n      Ans: float }\n\nlet private constants = set [ \"pi\"; \"e\"; \"tau\"; \"phi\"; \"ans\" ]\n\nlet private functions =\n    set\n        [ \"sqrt\"; \"cbrt\"; \"abs\"; \"ln\"; \"log\"; \"log2\"; \"exp\"\n          \"sin\"; \"cos\"; \"tan\"; \"asin\"; \"acos\"; \"atan\"\n          \"sinh\"; \"cosh\"; \"tanh\"; \"asinh\"; \"acosh\"; \"atanh\"\n          \"floor\"; \"ceil\"; \"round\" ]\n\n// ---------------------------------------------------------------------------\n// Tokenizer\n// ---------------------------------------------------------------------------\n\nlet tokenize (input: string) : TokenKind list =\n    let tokens = ResizeArray<TokenKind>()\n    let n = input.Length\n    let mutable i = 0\n\n    let isDigit c = c >= '0' && c <= '9'\n    let isLetter c = (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')\n\n    while i < n do\n        let c = input.[i]\n\n        if Char.IsWhiteSpace c then\n            i <- i + 1\n        elif isDigit c || (c = '.' && i + 1 < n && isDigit input.[i + 1]) then\n            let start = i\n\n            while i < n && isDigit input.[i] do\n                i <- i + 1\n\n            if i < n && input.[i] = '.' then\n                i <- i + 1\n\n                while i < n && isDigit input.[i] do\n                    i <- i + 1\n\n            // `e`/`E` starts an exponent only when followed by an optional\n            // sign and at least one digit; otherwise it is the constant `e`.\n            if i < n && (input.[i] = 'e' || input.[i] = 'E') then\n                let mutable j = i + 1\n\n                if j < n && (input.[j] = '+' || input.[j] = '-') then\n                    j <- j + 1\n\n                if j < n && isDigit input.[j] then\n                    i <- j\n\n                    while i < n && isDigit input.[i] do\n                        i <- i + 1\n\n            let text = input.Substring(start, i - start)\n            let mutable value = 0.0\n\n            if Double.TryParse(text, NumberStyles.Float, CultureInfo.InvariantCulture, &value) then\n                tokens.Add(Number value)\n            else\n                raise (CalcException Syntax)\n        elif isLetter c then\n            let start = i\n            i <- i + 1\n\n            while i < n && (isLetter input.[i] || isDigit input.[i]) do\n                i <- i + 1\n\n            tokens.Add(Ident(input.Substring(start, i - start)))\n        else\n            match c with\n            | '+' ->\n                tokens.Add Plus\n                i <- i + 1\n            | '-' ->\n                tokens.Add Minus\n                i <- i + 1\n            | '*' ->\n                tokens.Add Star\n                i <- i + 1\n            | '/' ->\n                tokens.Add Slash\n                i <- i + 1\n            | '^' ->\n                tokens.Add Caret\n                i <- i + 1\n            | '!' ->\n                tokens.Add Bang\n                i <- i + 1\n            | '%' ->\n                tokens.Add Percent\n                i <- i + 1\n            | '(' ->\n                tokens.Add LParen\n                i <- i + 1\n            | ')' ->\n                tokens.Add RParen\n                i <- i + 1\n            | _ -> raise (CalcException Syntax)\n\n    tokens.Add Eof\n    List.ofSeq tokens\n\n// ---------------------------------------------------------------------------\n// Recursive-descent parser\n// ---------------------------------------------------------------------------\n\nlet parse (tokens: TokenKind list) : Expr =\n    let tokens = List.toArray tokens\n    let mutable pos = 0\n\n    let cur () = tokens.[pos]\n    let advance () = pos <- pos + 1\n    let syntax () : 'a = raise (CalcException Syntax)\n\n    let isImplicitStart =\n        function\n        | LParen -> true\n        | Ident name -> Set.contains name constants || Set.contains name functions\n        | _ -> false\n\n    let rec parseExpr () =\n        let left = parseTerm ()\n        parseExprRest left\n\n    and parseExprRest left =\n        match cur () with\n        | Plus ->\n            advance ()\n            parseExprRest (Binary(\"+\", left, parseTerm ()))\n        | Minus ->\n            advance ()\n            parseExprRest (Binary(\"-\", left, parseTerm ()))\n        | _ -> left\n\n    and parseTerm () =\n        let left = parseUnary ()\n        parseTermRest left\n\n    and parseTermRest left =\n        match cur () with\n        | Star ->\n            advance ()\n            parseTermRest (Binary(\"*\", left, parseUnary ()))\n        | Slash ->\n            advance ()\n            parseTermRest (Binary(\"/\", left, parseUnary ()))\n        | Ident \"mod\" ->\n            advance ()\n            parseTermRest (Binary(\"mod\", left, parseUnary ()))\n        | tok when isImplicitStart tok -> parseTermRest (Binary(\"*\", left, parseUnary ()))\n        | _ -> left\n\n    and parseUnary () =\n        match cur () with\n        | Plus ->\n            advance ()\n            Unary('+', parseUnary ())\n        | Minus ->\n            advance ()\n            Unary('-', parseUnary ())\n        | _ -> parsePower ()\n\n    and parsePower () =\n        let left = parsePostfix ()\n\n        match cur () with\n        | Caret ->\n            advance ()\n            Binary(\"^\", left, parseUnary ())\n        | _ -> left\n\n    and parsePostfix () = parsePostfixRest (parsePrimary ())\n\n    and parsePostfixRest node =\n        match cur () with\n        | Bang ->\n            advance ()\n            parsePostfixRest (Postfix('!', node))\n        | Percent ->\n            advance ()\n            parsePostfixRest (Postfix('%', node))\n        | _ -> node\n\n    and parsePrimary () =\n        match cur () with\n        | Number v ->\n            advance ()\n            Literal v\n        | LParen ->\n            advance ()\n            let inner = parseExpr ()\n\n            match cur () with\n            | RParen ->\n                advance ()\n                inner\n            | _ -> syntax ()\n        | Ident name when Set.contains name constants ->\n            advance ()\n            Constant name\n        | Ident name when Set.contains name functions ->\n            advance ()\n\n            match cur () with\n            | LParen ->\n                advance ()\n                let arg = parseExpr ()\n\n                match cur () with\n                | RParen ->\n                    advance ()\n                    Call(name, arg)\n                | _ -> syntax ()\n            | _ -> syntax ()\n        | _ -> syntax ()\n\n    match cur () with\n    | Eof -> syntax ()\n    | _ -> ()\n\n    let expr = parseExpr ()\n\n    match cur () with\n    | Eof -> expr\n    | _ -> syntax ()\n\n// ---------------------------------------------------------------------------\n// Evaluator\n// ---------------------------------------------------------------------------\n\n/// Reject NaN/Infinity as overflow and normalize negative zero to zero.\nlet private check (v: float) : float =\n    if Double.IsNaN v || Double.IsInfinity v then\n        raise (CalcException Overflow)\n    elif v = 0.0 then\n        0.0\n    else\n        v\n\nlet private constantValue (ctx: EvalContext) =\n    function\n    | \"pi\" -> Math.PI\n    | \"e\" -> Math.E\n    | \"tau\" -> Math.Tau\n    | \"phi\" -> (1.0 + Math.Sqrt 5.0) / 2.0\n    | \"ans\" -> ctx.Ans\n    | _ -> raise (CalcException Syntax)\n\nlet private toRadians (ctx: EvalContext) (v: float) =\n    if ctx.Deg then v * Math.PI / 180.0 else v\n\nlet private fromRadians (ctx: EvalContext) (v: float) =\n    if ctx.Deg then v * 180.0 / Math.PI else v\n\nlet private evalBinary (op: string) (a: float) (b: float) : float =\n    match op with\n    | \"+\" -> check (a + b)\n    | \"-\" -> check (a - b)\n    | \"*\" -> check (a * b)\n    | \"/\" ->\n        if b = 0.0 then\n            raise (CalcException DivisionByZero)\n\n        check (a / b)\n    | \"mod\" ->\n        if b = 0.0 then\n            raise (CalcException DivisionByZero)\n\n        // Floating-point remainder with the sign of the dividend (fmod).\n        check (a % b)\n    | \"^\" ->\n        if a = 0.0 && b = 0.0 then\n            1.0\n        elif a = 0.0 && b < 0.0 then\n            raise (CalcException Domain)\n        elif a < 0.0 && Math.Floor b <> b then\n            raise (CalcException Domain)\n        else\n            check (Math.Pow(a, b))\n    | _ -> raise (CalcException Syntax)\n\nlet private evalFactorial (v: float) : float =\n    if v < 0.0 || v <> Math.Floor v then\n        raise (CalcException Domain)\n    elif v > 170.0 then\n        raise (CalcException Overflow)\n    else\n        let n = int v\n        let mutable result = 1.0\n\n        for k in 2 .. n do\n            result <- result * float k\n\n        check result\n\nlet private evalCall (ctx: EvalContext) (name: string) (v: float) : float =\n    match name with\n    | \"sqrt\" ->\n        if v < 0.0 then\n            raise (CalcException Domain)\n\n        check (Math.Sqrt v)\n    | \"cbrt\" -> check (Math.Cbrt v)\n    | \"abs\" -> check (Math.Abs v)\n    | \"ln\" ->\n        if v <= 0.0 then\n            raise (CalcException Domain)\n\n        check (Math.Log v)\n    | \"log\" ->\n        if v <= 0.0 then\n            raise (CalcException Domain)\n\n        check (Math.Log10 v)\n    | \"log2\" ->\n        if v <= 0.0 then\n            raise (CalcException Domain)\n\n        check (Math.Log2 v)\n    | \"exp\" -> check (Math.Exp v)\n    | \"sin\" -> check (Math.Sin(toRadians ctx v))\n    | \"cos\" -> check (Math.Cos(toRadians ctx v))\n    | \"tan\" -> check (Math.Tan(toRadians ctx v))\n    | \"asin\" ->\n        if v < -1.0 || v > 1.0 then\n            raise (CalcException Domain)\n\n        check (fromRadians ctx (Math.Asin v))\n    | \"acos\" ->\n        if v < -1.0 || v > 1.0 then\n            raise (CalcException Domain)\n\n        check (fromRadians ctx (Math.Acos v))\n    | \"atan\" -> check (fromRadians ctx (Math.Atan v))\n    | \"sinh\" -> check (Math.Sinh v)\n    | \"cosh\" -> check (Math.Cosh v)\n    | \"tanh\" -> check (Math.Tanh v)\n    | \"asinh\" -> check (Math.Asinh v)\n    | \"acosh\" ->\n        if v < 1.0 then\n            raise (CalcException Domain)\n\n        check (Math.Acosh v)\n    | \"atanh\" ->\n        if v <= -1.0 || v >= 1.0 then\n            raise (CalcException Domain)\n\n        check (Math.Atanh v)\n    | \"floor\" -> check (Math.Floor v)\n    | \"ceil\" -> check (Math.Ceiling v)\n    | \"round\" -> check (Math.Round(v, MidpointRounding.AwayFromZero))\n    | _ -> raise (CalcException Syntax)\n\nlet rec private eval (ctx: EvalContext) (expr: Expr) : float =\n    match expr with\n    | Literal v -> check v\n    | Constant name -> constantValue ctx name\n    | Unary('-', child) -> check (-(eval ctx child))\n    | Unary(_, child) -> eval ctx child\n    | Binary(op, left, right) ->\n        let a = eval ctx left\n        let b = eval ctx right\n        evalBinary op a b\n    | Postfix('%', child) -> check (eval ctx child / 100.0)\n    | Postfix('!', child) -> evalFactorial (eval ctx child)\n    | Postfix(_, child) -> eval ctx child\n    | Call(name, arg) -> evalCall ctx name (eval ctx arg)\n\nlet evaluate (expr: string) (deg: bool) (ans: float) : float =\n    let ast = expr |> tokenize |> parse\n    let ctx = { Deg = deg; Ans = ans }\n    check (eval ctx ast)\n\n// ---------------------------------------------------------------------------\n// Formatting and CLI\n// ---------------------------------------------------------------------------\n\nlet formatNumber (v: float) : string =\n    if v = 0.0 then\n        \"0\"\n    else\n        v.ToString(\"R\", CultureInfo.InvariantCulture)\n\nlet private tryParseNumber (s: string) : float option =\n    let mutable value = 0.0\n\n    if Double.TryParse(s, NumberStyles.Float, CultureInfo.InvariantCulture, &value) then\n        Some value\n    else\n        None\n\nlet private runStdin (initialDeg: bool) (initialAns: float) : int =\n    let mutable deg = initialDeg\n    let mutable ans = initialAns\n\n    let processLine (trimmed: string) =\n        if trimmed.StartsWith(\"#\", StringComparison.Ordinal) then\n            let parts = trimmed.Split((null: char[]), StringSplitOptions.RemoveEmptyEntries)\n\n            if parts.Length > 0 then\n                match parts.[0] with\n                | \"#deg\" -> deg <- true\n                | \"#rad\" -> deg <- false\n                | \"#ans\" when parts.Length >= 2 ->\n                    match tryParseNumber parts.[1] with\n                    | Some v -> ans <- v\n                    | None -> ()\n                | _ -> ()\n        else\n            try\n                let result = evaluate trimmed deg ans\n                Console.WriteLine(formatNumber result)\n                ans <- result\n            with CalcException kind ->\n                Console.WriteLine(\"Error: \" + errorKindText kind)\n\n    let rec loop () =\n        match Console.In.ReadLine() with\n        | null -> ()\n        | line ->\n            let trimmed = line.Trim()\n\n            if trimmed.Length > 0 then\n                processLine trimmed\n                loop ()\n\n    loop ()\n    0\n\n[<EntryPoint>]\nlet main (args: string[]) : int =\n    let mutable deg = false\n    let mutable ans = 0.0\n    let mutable expr = None\n    let mutable showHelp = false\n    let mutable i = 0\n    let mutable badArgs = false\n\n    while i < args.Length && not badArgs do\n        match args.[i] with\n        | \"--deg\" ->\n            deg <- true\n            i <- i + 1\n        | \"--rad\" ->\n            deg <- false\n            i <- i + 1\n        | \"--ans\" ->\n            if i + 1 >= args.Length then\n                badArgs <- true\n            else\n                match tryParseNumber args.[i + 1] with\n                | Some v ->\n                    ans <- v\n                    i <- i + 2\n                | None -> badArgs <- true\n        | \"--help\"\n        | \"-h\" ->\n            showHelp <- true\n            i <- i + 1\n        | arg ->\n            if expr.IsSome then\n                badArgs <- true\n            else\n                expr <- Some arg\n                i <- i + 1\n\n    if badArgs then\n        eprintfn \"Error: syntax\"\n        1\n    elif showHelp && expr.IsNone then\n        printfn \"Usage: calc [--deg] [--rad] [--ans N] [expr]\"\n        0\n    else\n        match expr with\n        | None -> runStdin deg ans\n        | Some e ->\n            try\n                let result = evaluate e deg ans\n                printfn \"%s\" (formatNumber result)\n                0\n            with CalcException kind ->\n                eprintfn \"Error: %s\" (errorKindText kind)\n                1\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": null,
      "tio": "fsharp",
      "local": "fsharp"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "dotnet out/calc.dll",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Go",
    "slug": "go",
    "status": "done",
    "source": "calc.go",
    "sourceText": "// Command calc is the Polycalc engineering calculator, implemented in Go\n// using only the standard library. It supports single-expression evaluation\n// via command-line arguments and a line-oriented stdin session mode.\npackage main\n\nimport (\n\t\"bufio\"\n\t\"errors\"\n\t\"fmt\"\n\t\"math\"\n\t\"os\"\n\t\"strconv\"\n\t\"strings\"\n)\n\nvar (\n\terrSyntax   = errors.New(\"syntax\")\n\terrDivZero  = errors.New(\"division by zero\")\n\terrDomain   = errors.New(\"domain\")\n\terrOverflow = errors.New(\"overflow\")\n)\n\nconst (\n\tdegToRad = math.Pi / 180\n\tradToDeg = 180 / math.Pi\n)\n\nvar constants = map[string]float64{\n\t\"pi\":  math.Pi,\n\t\"e\":   math.E,\n\t\"tau\": 2 * math.Pi,\n\t\"phi\": (1 + math.Sqrt(5)) / 2,\n}\n\nvar functions = map[string]bool{\n\t\"sqrt\": true, \"cbrt\": true, \"abs\": true,\n\t\"ln\": true, \"log\": true, \"log2\": true, \"exp\": true,\n\t\"sin\": true, \"cos\": true, \"tan\": true,\n\t\"asin\": true, \"acos\": true, \"atan\": true,\n\t\"sinh\": true, \"cosh\": true, \"tanh\": true,\n\t\"asinh\": true, \"acosh\": true, \"atanh\": true,\n\t\"floor\": true, \"ceil\": true, \"round\": true,\n}\n\n// ---------------------------------------------------------------------------\n// Tokenizer\n// ---------------------------------------------------------------------------\n\ntype tokenKind int\n\nconst (\n\ttokNumber tokenKind = iota\n\ttokIdent\n\ttokOp\n\ttokLParen\n\ttokRParen\n\ttokBang\n\ttokPercent\n\ttokEOF\n)\n\ntype token struct {\n\tkind tokenKind\n\ttext string\n}\n\nfunc isDigit(b byte) bool {\n\treturn b >= '0' && b <= '9'\n}\n\nfunc isIdentStart(b byte) bool {\n\treturn b == '_' || (b >= 'a' && b <= 'z') || (b >= 'A' && b <= 'Z')\n}\n\nfunc isIdentPart(b byte) bool {\n\treturn isIdentStart(b) || isDigit(b)\n}\n\nfunc isSpace(b byte) bool {\n\treturn b == ' ' || b == '\\t' || b == '\\r' || b == '\\n' || b == '\\f' || b == '\\v'\n}\n\nfunc tokenize(src string) ([]token, error) {\n\ttokens := make([]token, 0, 16)\n\ti, n := 0, len(src)\n\tfor i < n {\n\t\tch := src[i]\n\t\tswitch {\n\t\tcase isSpace(ch):\n\t\t\ti++\n\t\tcase isDigit(ch) || (ch == '.' && i+1 < n && isDigit(src[i+1])):\n\t\t\tstart := i\n\t\t\tfor i < n && isDigit(src[i]) {\n\t\t\t\ti++\n\t\t\t}\n\t\t\tif i < n && src[i] == '.' {\n\t\t\t\ti++\n\t\t\t\tfor i < n && isDigit(src[i]) {\n\t\t\t\t\ti++\n\t\t\t\t}\n\t\t\t}\n\t\t\t// e/E starts an exponent only when followed by an optional sign\n\t\t\t// and at least one digit. Otherwise the number ends before the\n\t\t\t// e, which is then the constant e via implicit multiplication.\n\t\t\tif i < n && (src[i] == 'e' || src[i] == 'E') {\n\t\t\t\tj := i + 1\n\t\t\t\tif j < n && (src[j] == '+' || src[j] == '-') {\n\t\t\t\t\tj++\n\t\t\t\t}\n\t\t\t\tif j < n && isDigit(src[j]) {\n\t\t\t\t\ti = j + 1\n\t\t\t\t\tfor i < n && isDigit(src[i]) {\n\t\t\t\t\t\ti++\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t\ttokens = append(tokens, token{tokNumber, src[start:i]})\n\t\tcase isIdentStart(ch):\n\t\t\tstart := i\n\t\t\tfor i < n && isIdentPart(src[i]) {\n\t\t\t\ti++\n\t\t\t}\n\t\t\ttokens = append(tokens, token{tokIdent, src[start:i]})\n\t\tcase ch == '+' || ch == '-' || ch == '*' || ch == '/' || ch == '^':\n\t\t\ttokens = append(tokens, token{tokOp, string(ch)})\n\t\t\ti++\n\t\tcase ch == '(':\n\t\t\ttokens = append(tokens, token{tokLParen, \"(\"})\n\t\t\ti++\n\t\tcase ch == ')':\n\t\t\ttokens = append(tokens, token{tokRParen, \")\"})\n\t\t\ti++\n\t\tcase ch == '!':\n\t\t\ttokens = append(tokens, token{tokBang, \"!\"})\n\t\t\ti++\n\t\tcase ch == '%':\n\t\t\ttokens = append(tokens, token{tokPercent, \"%\"})\n\t\t\ti++\n\t\tdefault:\n\t\t\treturn nil, errSyntax\n\t\t}\n\t}\n\ttokens = append(tokens, token{tokEOF, \"\"})\n\treturn tokens, nil\n}\n\n// ---------------------------------------------------------------------------\n// Parser / evaluator\n// ---------------------------------------------------------------------------\n\ntype parser struct {\n\ttokens []token\n\tpos    int\n\tans    float64\n\tdeg    bool\n}\n\nfunc (p *parser) peek() token {\n\treturn p.tokens[p.pos]\n}\n\nfunc (p *parser) advance() token {\n\ttok := p.tokens[p.pos]\n\tp.pos++\n\treturn tok\n}\n\n// finite rejects NaN and infinities as overflow and normalizes negative zero.\nfunc finite(v float64) (float64, error) {\n\tif math.IsNaN(v) || math.IsInf(v, 0) {\n\t\treturn 0, errOverflow\n\t}\n\tif v == 0 {\n\t\treturn 0, nil\n\t}\n\treturn v, nil\n}\n\nfunc (p *parser) parse() (float64, error) {\n\tif p.peek().kind == tokEOF {\n\t\treturn 0, errSyntax\n\t}\n\tvalue, err := p.parseAdd()\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tif p.peek().kind != tokEOF {\n\t\treturn 0, errSyntax\n\t}\n\treturn finite(value)\n}\n\nfunc (p *parser) parseAdd() (float64, error) {\n\tvalue, err := p.parseMul()\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tfor {\n\t\ttok := p.peek()\n\t\tif tok.kind != tokOp || (tok.text != \"+\" && tok.text != \"-\") {\n\t\t\tbreak\n\t\t}\n\t\tp.advance()\n\t\trhs, err := p.parseMul()\n\t\tif err != nil {\n\t\t\treturn 0, err\n\t\t}\n\t\tif tok.text == \"+\" {\n\t\t\tvalue, err = finite(value + rhs)\n\t\t} else {\n\t\t\tvalue, err = finite(value - rhs)\n\t\t}\n\t\tif err != nil {\n\t\t\treturn 0, err\n\t\t}\n\t}\n\treturn value, nil\n}\n\nfunc (p *parser) parseMul() (float64, error) {\n\tvalue, err := p.parseUnary()\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tfor {\n\t\ttok := p.peek()\n\t\tswitch {\n\t\tcase tok.kind == tokOp && (tok.text == \"*\" || tok.text == \"/\"):\n\t\t\tp.advance()\n\t\t\trhs, err := p.parseUnary()\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\t\tif tok.text == \"*\" {\n\t\t\t\tvalue, err = finite(value * rhs)\n\t\t\t} else {\n\t\t\t\tif rhs == 0 {\n\t\t\t\t\treturn 0, errDivZero\n\t\t\t\t}\n\t\t\t\tvalue, err = finite(value / rhs)\n\t\t\t}\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\tcase tok.kind == tokIdent && tok.text == \"mod\":\n\t\t\tp.advance()\n\t\t\trhs, err := p.parseUnary()\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\t\tif rhs == 0 {\n\t\t\t\treturn 0, errDivZero\n\t\t\t}\n\t\t\tvalue, err = finite(math.Mod(value, rhs))\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\tcase tok.kind == tokLParen || (tok.kind == tokIdent && tok.text != \"mod\"):\n\t\t\t// Implicit multiplication: number/constant/closing paren\n\t\t\t// followed by a constant, function, or opening paren.\n\t\t\trhs, err := p.parseUnary()\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\t\tvalue, err = finite(value * rhs)\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\tdefault:\n\t\t\treturn value, nil\n\t\t}\n\t}\n}\n\nfunc (p *parser) parseUnary() (float64, error) {\n\ttok := p.peek()\n\tif tok.kind == tokOp && (tok.text == \"+\" || tok.text == \"-\") {\n\t\tp.advance()\n\t\tvalue, err := p.parseUnary()\n\t\tif err != nil {\n\t\t\treturn 0, err\n\t\t}\n\t\tif tok.text == \"-\" {\n\t\t\treturn finite(-value)\n\t\t}\n\t\treturn value, nil\n\t}\n\treturn p.parsePower()\n}\n\nfunc (p *parser) parsePower() (float64, error) {\n\tbase, err := p.parsePostfix()\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\ttok := p.peek()\n\tif tok.kind == tokOp && tok.text == \"^\" {\n\t\tp.advance()\n\t\texponent, err := p.parseUnary()\n\t\tif err != nil {\n\t\t\treturn 0, err\n\t\t}\n\t\treturn power(base, exponent)\n\t}\n\treturn base, nil\n}\n\nfunc (p *parser) parsePostfix() (float64, error) {\n\tvalue, err := p.parsePrimary()\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tfor {\n\t\ttok := p.peek()\n\t\tswitch tok.kind {\n\t\tcase tokBang:\n\t\t\tp.advance()\n\t\t\tvalue, err = factorial(value)\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\tcase tokPercent:\n\t\t\tp.advance()\n\t\t\tvalue, err = finite(value / 100)\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\tdefault:\n\t\t\treturn value, nil\n\t\t}\n\t}\n}\n\nfunc (p *parser) parsePrimary() (float64, error) {\n\ttok := p.peek()\n\tswitch tok.kind {\n\tcase tokNumber:\n\t\tp.advance()\n\t\tv, err := strconv.ParseFloat(tok.text, 64)\n\t\tif err != nil {\n\t\t\tif math.IsInf(v, 0) {\n\t\t\t\treturn 0, errOverflow\n\t\t\t}\n\t\t\treturn 0, errSyntax\n\t\t}\n\t\treturn finite(v)\n\tcase tokLParen:\n\t\tp.advance()\n\t\tvalue, err := p.parseAdd()\n\t\tif err != nil {\n\t\t\treturn 0, err\n\t\t}\n\t\tif p.peek().kind != tokRParen {\n\t\t\treturn 0, errSyntax\n\t\t}\n\t\tp.advance()\n\t\treturn value, nil\n\tcase tokIdent:\n\t\tname := tok.text\n\t\tif v, ok := constants[name]; ok {\n\t\t\tp.advance()\n\t\t\treturn v, nil\n\t\t}\n\t\tswitch {\n\t\tcase name == \"ans\":\n\t\t\tp.advance()\n\t\t\treturn finite(p.ans)\n\t\tcase functions[name]:\n\t\t\tp.advance()\n\t\t\tif p.peek().kind != tokLParen {\n\t\t\t\treturn 0, errSyntax\n\t\t\t}\n\t\t\tp.advance()\n\t\t\targ, err := p.parseAdd()\n\t\t\tif err != nil {\n\t\t\t\treturn 0, err\n\t\t\t}\n\t\t\tif p.peek().kind != tokRParen {\n\t\t\t\treturn 0, errSyntax\n\t\t\t}\n\t\t\tp.advance()\n\t\t\treturn p.call(name, arg)\n\t\tdefault:\n\t\t\treturn 0, errSyntax\n\t\t}\n\t}\n\treturn 0, errSyntax\n}\n\nfunc (p *parser) toRadians(x float64) float64 {\n\tif p.deg {\n\t\treturn x * degToRad\n\t}\n\treturn x\n}\n\nfunc (p *parser) fromRadians(x float64) float64 {\n\tif p.deg {\n\t\treturn x * radToDeg\n\t}\n\treturn x\n}\n\nfunc (p *parser) call(name string, x float64) (float64, error) {\n\tswitch name {\n\tcase \"sqrt\":\n\t\tif x < 0 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(math.Sqrt(x))\n\tcase \"cbrt\":\n\t\treturn finite(math.Cbrt(x))\n\tcase \"abs\":\n\t\treturn finite(math.Abs(x))\n\tcase \"ln\":\n\t\tif x <= 0 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(math.Log(x))\n\tcase \"log\":\n\t\tif x <= 0 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(math.Log10(x))\n\tcase \"log2\":\n\t\tif x <= 0 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(math.Log2(x))\n\tcase \"exp\":\n\t\treturn finite(math.Exp(x))\n\tcase \"sin\":\n\t\treturn finite(math.Sin(p.toRadians(x)))\n\tcase \"cos\":\n\t\treturn finite(math.Cos(p.toRadians(x)))\n\tcase \"tan\":\n\t\treturn finite(math.Tan(p.toRadians(x)))\n\tcase \"asin\":\n\t\tif x < -1 || x > 1 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(p.fromRadians(math.Asin(x)))\n\tcase \"acos\":\n\t\tif x < -1 || x > 1 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(p.fromRadians(math.Acos(x)))\n\tcase \"atan\":\n\t\treturn finite(p.fromRadians(math.Atan(x)))\n\tcase \"sinh\":\n\t\treturn finite(math.Sinh(x))\n\tcase \"cosh\":\n\t\treturn finite(math.Cosh(x))\n\tcase \"tanh\":\n\t\treturn finite(math.Tanh(x))\n\tcase \"asinh\":\n\t\treturn finite(math.Asinh(x))\n\tcase \"acosh\":\n\t\tif x < 1 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(math.Acosh(x))\n\tcase \"atanh\":\n\t\tif x <= -1 || x >= 1 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn finite(math.Atanh(x))\n\tcase \"floor\":\n\t\treturn finite(math.Floor(x))\n\tcase \"ceil\":\n\t\treturn finite(math.Ceil(x))\n\tcase \"round\":\n\t\treturn finite(math.Round(x))\n\t}\n\treturn 0, errSyntax\n}\n\nfunc power(base, exponent float64) (float64, error) {\n\tif exponent == 0 {\n\t\t// Includes 0^0 = 1 per spec.\n\t\treturn 1, nil\n\t}\n\tif base == 0 {\n\t\tif exponent < 0 {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\treturn 0, nil\n\t}\n\tif base < 0 {\n\t\tif math.Trunc(exponent) != exponent {\n\t\t\treturn 0, errDomain\n\t\t}\n\t\tif math.Mod(exponent, 2) != 0 {\n\t\t\treturn finite(-math.Pow(-base, exponent))\n\t\t}\n\t\treturn finite(math.Pow(-base, exponent))\n\t}\n\treturn finite(math.Pow(base, exponent))\n}\n\nfunc factorial(x float64) (float64, error) {\n\tif math.IsNaN(x) || math.IsInf(x, 0) {\n\t\treturn 0, errOverflow\n\t}\n\tif x < 0 || math.Floor(x) != x {\n\t\treturn 0, errDomain\n\t}\n\tif x > 170 {\n\t\treturn 0, errOverflow\n\t}\n\tresult := 1.0\n\tfor i := 2; i <= int(x); i++ {\n\t\tresult *= float64(i)\n\t}\n\treturn finite(result)\n}\n\nfunc evaluate(expr string, ans float64, deg bool) (float64, error) {\n\ttokens, err := tokenize(expr)\n\tif err != nil {\n\t\treturn 0, err\n\t}\n\tp := &parser{tokens: tokens, ans: ans, deg: deg}\n\treturn p.parse()\n}\n\n// ---------------------------------------------------------------------------\n// Formatting and CLI\n// ---------------------------------------------------------------------------\n\nfunc formatNumber(v float64) string {\n\tif v == 0 {\n\t\treturn \"0\"\n\t}\n\treturn strconv.FormatFloat(v, 'g', -1, 64)\n}\n\nfunc runStdin(deg bool, ans float64) int {\n\tscanner := bufio.NewScanner(os.Stdin)\n\tscanner.Buffer(make([]byte, 0, 64*1024), 1024*1024)\n\tout := bufio.NewWriter(os.Stdout)\n\tdefer out.Flush()\n\n\tfor scanner.Scan() {\n\t\tline := strings.TrimSpace(scanner.Text())\n\t\tif line == \"\" {\n\t\t\tbreak\n\t\t}\n\t\tif strings.HasPrefix(line, \"#\") {\n\t\t\tfields := strings.Fields(line)\n\t\t\tswitch strings.ToLower(fields[0]) {\n\t\t\tcase \"#deg\":\n\t\t\t\tdeg = true\n\t\t\tcase \"#rad\":\n\t\t\t\tdeg = false\n\t\t\tcase \"#ans\":\n\t\t\t\tif len(fields) >= 2 {\n\t\t\t\t\tif v, err := strconv.ParseFloat(fields[1], 64); err == nil {\n\t\t\t\t\t\tans = v\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t\tcontinue\n\t\t}\n\t\tresult, err := evaluate(line, ans, deg)\n\t\tif err != nil {\n\t\t\tfmt.Fprintf(out, \"Error: %s\\n\", err)\n\t\t} else {\n\t\t\tfmt.Fprintln(out, formatNumber(result))\n\t\t\tans = result\n\t\t}\n\t\tout.Flush()\n\t}\n\treturn 0\n}\n\nfunc run(args []string) int {\n\tdeg := false\n\tans := 0.0\n\tvar positional []string\n\n\tfor i := 0; i < len(args); i++ {\n\t\targ := args[i]\n\t\tswitch arg {\n\t\tcase \"--deg\":\n\t\t\tdeg = true\n\t\tcase \"--rad\":\n\t\t\tdeg = false\n\t\tcase \"--ans\":\n\t\t\tif i+1 >= len(args) {\n\t\t\t\tfmt.Fprintln(os.Stderr, \"Error: syntax\")\n\t\t\t\treturn 1\n\t\t\t}\n\t\t\ti++\n\t\t\tv, err := strconv.ParseFloat(args[i], 64)\n\t\t\tif err != nil {\n\t\t\t\tif math.IsInf(v, 0) {\n\t\t\t\t\tfmt.Fprintln(os.Stderr, \"Error: overflow\")\n\t\t\t\t} else {\n\t\t\t\t\tfmt.Fprintln(os.Stderr, \"Error: syntax\")\n\t\t\t\t}\n\t\t\t\treturn 1\n\t\t\t}\n\t\t\tans = v\n\t\tcase \"--help\", \"-h\":\n\t\t\tfmt.Println(\"Usage: calc [--deg|--rad] [--ans N] <expr>\")\n\t\t\treturn 0\n\t\tdefault:\n\t\t\tpositional = append(positional, arg)\n\t\t}\n\t}\n\n\tif len(positional) == 0 {\n\t\treturn runStdin(deg, ans)\n\t}\n\n\tresult, err := evaluate(strings.Join(positional, \" \"), ans, deg)\n\tif err != nil {\n\t\tfmt.Fprintf(os.Stderr, \"Error: %s\\n\", err)\n\t\treturn 1\n\t}\n\tfmt.Println(formatNumber(result))\n\treturn 0\n}\n\nfunc main() {\n\tos.Exit(run(os.Args[1:]))\n}\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "go",
      "tio": "go",
      "local": "go"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "C:\\Users\\LENOVO\\Documents\\Default Project\\implementations\\go\\calc.exe",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Groovy",
    "slug": "groovy",
    "status": "done",
    "source": "calc.groovy",
    "sourceText": "import java.io.BufferedReader\nimport java.io.IOException\nimport java.io.InputStreamReader\n\n/**\n * Polycalc engineering calculator - stdlib-only Groovy implementation.\n *\n * Features a hand-written tokenizer, recursive-descent parser, and evaluator\n * covering the full Polycalc v1 specification.\n */\nclass Calc {\n\n    static class CalcError extends RuntimeException {\n        final String kind\n\n        CalcError(String kind) {\n            super(kind)\n            this.kind = kind\n        }\n    }\n\n    static void fail(String kind) {\n        throw new CalcError(kind)\n    }\n\n    static double finite(double x) {\n        if (!Double.isFinite(x)) {\n            fail('overflow')\n        }\n        // Normalize negative zero to positive zero.\n        if (x == 0.0d) {\n            return 0.0d\n        }\n        return x\n    }\n\n    // -----------------------------------------------------------------------\n    // Tokenizer\n    // -----------------------------------------------------------------------\n\n    enum Kind {\n        NUMBER, IDENT, OP, LPAREN, RPAREN, BANG, PERCENT, EOF\n    }\n\n    static class Token {\n        final Kind kind\n        final String value\n\n        Token(Kind kind, String value) {\n            this.kind = kind\n            this.value = value\n        }\n    }\n\n    static boolean isDigit(String ch) {\n        return ch >= '0' && ch <= '9'\n    }\n\n    static boolean isIdentStart(String ch) {\n        return Character.isLetter(ch.charAt(0)) || ch == '_'\n    }\n\n    static boolean isIdentPart(String ch) {\n        return Character.isLetterOrDigit(ch.charAt(0)) || ch == '_'\n    }\n\n    static List<Token> tokenize(String src) {\n        List<Token> tokens = new ArrayList<>()\n        int i = 0\n        int n = src.length()\n        while (i < n) {\n            String ch = src[i]\n            if (ch == ' ' || ch == '\\t' || ch == '\\r' || ch == '\\n' || ch == '\\f' || ch == '\\u000B') {\n                i++\n                continue\n            }\n            if (isDigit(ch) || (ch == '.' && i + 1 < n && isDigit(src[i + 1]))) {\n                int start = i\n                while (i < n && isDigit(src[i])) {\n                    i++\n                }\n                if (i < n && src[i] == '.') {\n                    i++\n                    while (i < n && isDigit(src[i])) {\n                        i++\n                    }\n                }\n                // An exponent starts only when e/E is followed by an optional\n                // sign and at least one digit. Otherwise `e` remains a constant.\n                if (i < n && (src[i] == 'e' || src[i] == 'E')) {\n                    int j = i + 1\n                    if (j < n && (src[j] == '+' || src[j] == '-')) {\n                        j++\n                    }\n                    if (j < n && isDigit(src[j])) {\n                        i = j + 1\n                        while (i < n && isDigit(src[i])) {\n                            i++\n                        }\n                    }\n                }\n                tokens.add(new Token(Kind.NUMBER, src.substring(start, i)))\n                continue\n            }\n            if (isIdentStart(ch)) {\n                int start = i\n                while (i < n && isIdentPart(src[i])) {\n                    i++\n                }\n                tokens.add(new Token(Kind.IDENT, src.substring(start, i)))\n                continue\n            }\n            if (ch == '+' || ch == '-' || ch == '*' || ch == '/' || ch == '^') {\n                tokens.add(new Token(Kind.OP, ch))\n                i++\n                continue\n            }\n            if (ch == '(') {\n                tokens.add(new Token(Kind.LPAREN, '('))\n                i++\n                continue\n            }\n            if (ch == ')') {\n                tokens.add(new Token(Kind.RPAREN, ')'))\n                i++\n                continue\n            }\n            if (ch == '!') {\n                tokens.add(new Token(Kind.BANG, '!'))\n                i++\n                continue\n            }\n            if (ch == '%') {\n                tokens.add(new Token(Kind.PERCENT, '%'))\n                i++\n                continue\n            }\n            fail('syntax')\n        }\n        tokens.add(new Token(Kind.EOF, ''))\n        return tokens\n    }\n\n    // -----------------------------------------------------------------------\n    // Constants, functions, and numeric helpers\n    // -----------------------------------------------------------------------\n\n    static boolean isConstant(String name) {\n        return name == 'pi' || name == 'e' || name == 'tau' || name == 'phi'\n    }\n\n    static double constantValue(String name) {\n        switch (name) {\n            case 'pi':\n                return Math.PI\n            case 'e':\n                return Math.E\n            case 'tau':\n                return Math.PI * 2.0d\n            case 'phi':\n                return (1.0d + Math.sqrt(5.0d)) / 2.0d\n            default:\n                fail('syntax')\n                return 0.0d\n        }\n    }\n\n    static boolean isFunction(String name) {\n        switch (name) {\n            case 'sqrt':\n            case 'cbrt':\n            case 'abs':\n            case 'ln':\n            case 'log':\n            case 'log2':\n            case 'exp':\n            case 'sin':\n            case 'cos':\n            case 'tan':\n            case 'asin':\n            case 'acos':\n            case 'atan':\n            case 'sinh':\n            case 'cosh':\n            case 'tanh':\n            case 'asinh':\n            case 'acosh':\n            case 'atanh':\n            case 'floor':\n            case 'ceil':\n            case 'round':\n                return true\n            default:\n                return false\n        }\n    }\n\n    static double factorial(double x) {\n        if (!Double.isFinite(x)) {\n            fail('overflow')\n        }\n        if (x < 0.0d || x != Math.floor(x)) {\n            fail('domain')\n        }\n        if (x > 170.0d) {\n            fail('overflow')\n        }\n        double result = 1.0d\n        int n = (int) x\n        for (int k = 2; k <= n; k++) {\n            result *= k\n        }\n        return finite(result)\n    }\n\n    static double power(double base, double exponent) {\n        if (base == 0.0d && exponent < 0.0d) {\n            fail('domain')\n        }\n        if (base < 0.0d && exponent != Math.floor(exponent)) {\n            fail('domain')\n        }\n        double result = Math.pow(base, exponent)\n        if (Double.isNaN(result)) {\n            fail('domain')\n        }\n        return finite(result)\n    }\n\n    // -----------------------------------------------------------------------\n    // Parser / evaluator\n    // -----------------------------------------------------------------------\n\n    static class Parser {\n        final List<Token> tokens\n        int pos = 0\n        final double ans\n        final boolean deg\n\n        Parser(List<Token> tokens, double ans, boolean deg) {\n            this.tokens = tokens\n            this.ans = ans\n            this.deg = deg\n        }\n\n        Token peek() {\n            return tokens.get(pos)\n        }\n\n        Token advance() {\n            Token tok = tokens.get(pos)\n            pos++\n            return tok\n        }\n\n        boolean peekOp(String op) {\n            Token tok = peek()\n            return tok.kind == Kind.OP && tok.value == op\n        }\n\n        double parse() {\n            if (peek().kind == Kind.EOF) {\n                Calc.fail('syntax')\n            }\n            double value = parseAdd()\n            if (peek().kind != Kind.EOF) {\n                Calc.fail('syntax')\n            }\n            return Calc.finite(value)\n        }\n\n        double parseAdd() {\n            double value = parseMul()\n            while (peekOp('+') || peekOp('-')) {\n                String op = advance().value\n                double rhs = parseMul()\n                if (op == '+') {\n                    value = Calc.finite(value + rhs)\n                } else {\n                    value = Calc.finite(value - rhs)\n                }\n            }\n            return value\n        }\n\n        double parseMul() {\n            double value = parseUnary()\n            while (true) {\n                Token tok = peek()\n                if (tok.kind == Kind.OP && (tok.value == '*' || tok.value == '/')) {\n                    String op = advance().value\n                    double rhs = parseUnary()\n                    if (op == '*') {\n                        value = Calc.finite(value * rhs)\n                    } else {\n                        if (rhs == 0.0d) {\n                            Calc.fail('division by zero')\n                        }\n                        value = Calc.finite(value / rhs)\n                    }\n                } else if (tok.kind == Kind.IDENT && tok.value == 'mod') {\n                    advance()\n                    double rhs = parseUnary()\n                    if (rhs == 0.0d) {\n                        Calc.fail('division by zero')\n                    }\n                    value = Calc.finite(value % rhs)\n                } else if (tok.kind == Kind.LPAREN\n                        || (tok.kind == Kind.IDENT && tok.value != 'mod')) {\n                    // Implicit multiplication.\n                    double rhs = parseUnary()\n                    value = Calc.finite(value * rhs)\n                } else {\n                    break\n                }\n            }\n            return value\n        }\n\n        double parseUnary() {\n            Token tok = peek()\n            if (tok.kind == Kind.OP && (tok.value == '+' || tok.value == '-')) {\n                advance()\n                double value = parseUnary()\n                return tok.value == '-' ? Calc.finite(-value) : value\n            }\n            return parsePower()\n        }\n\n        double parsePower() {\n            double base = parsePostfix()\n            if (peekOp('^')) {\n                advance()\n                double exponent = parseUnary()\n                return Calc.power(base, exponent)\n            }\n            return base\n        }\n\n        double parsePostfix() {\n            double value = parsePrimary()\n            while (true) {\n                Token tok = peek()\n                if (tok.kind == Kind.BANG) {\n                    advance()\n                    value = Calc.factorial(value)\n                } else if (tok.kind == Kind.PERCENT) {\n                    advance()\n                    value = Calc.finite(value / 100.0d)\n                } else {\n                    break\n                }\n            }\n            return value\n        }\n\n        double parsePrimary() {\n            Token tok = peek()\n            if (tok.kind == Kind.NUMBER) {\n                advance()\n                try {\n                    return Calc.finite(Double.parseDouble(tok.value))\n                } catch (NumberFormatException e) {\n                    Calc.fail('syntax')\n                }\n            }\n            if (tok.kind == Kind.LPAREN) {\n                advance()\n                double value = parseAdd()\n                if (peek().kind != Kind.RPAREN) {\n                    Calc.fail('syntax')\n                }\n                advance()\n                return value\n            }\n            if (tok.kind == Kind.IDENT) {\n                String name = tok.value\n                if (name == 'ans') {\n                    advance()\n                    return Calc.finite(ans)\n                }\n                if (Calc.isConstant(name)) {\n                    advance()\n                    return Calc.constantValue(name)\n                }\n                if (Calc.isFunction(name)) {\n                    advance()\n                    if (peek().kind != Kind.LPAREN) {\n                        Calc.fail('syntax')\n                    }\n                    advance()\n                    double arg = parseAdd()\n                    if (peek().kind != Kind.RPAREN) {\n                        Calc.fail('syntax')\n                    }\n                    advance()\n                    return call(name, arg)\n                }\n                Calc.fail('syntax')\n            }\n            Calc.fail('syntax')\n            return 0.0d\n        }\n\n        double call(String name, double x) {\n            switch (name) {\n                case 'sqrt':\n                    if (x < 0.0d) {\n                        Calc.fail('domain')\n                    }\n                    return Calc.finite(Math.sqrt(x))\n                case 'cbrt':\n                    return Calc.finite(Math.cbrt(x))\n                case 'abs':\n                    return Calc.finite(Math.abs(x))\n                case 'ln':\n                    if (x <= 0.0d) {\n                        Calc.fail('domain')\n                    }\n                    return Calc.finite(Math.log(x))\n                case 'log':\n                    if (x <= 0.0d) {\n                        Calc.fail('domain')\n                    }\n                    return Calc.finite(Math.log10(x))\n                case 'log2':\n                    if (x <= 0.0d) {\n                        Calc.fail('domain')\n                    }\n                    return Calc.finite(Math.log(x) / Math.log(2.0d))\n                case 'exp':\n                    return Calc.finite(Math.exp(x))\n                case 'sin':\n                    return Calc.finite(Math.sin(deg ? Math.toRadians(x) : x))\n                case 'cos':\n                    return Calc.finite(Math.cos(deg ? Math.toRadians(x) : x))\n                case 'tan':\n                    return Calc.finite(Math.tan(deg ? Math.toRadians(x) : x))\n                case 'asin':\n                    if (x < -1.0d || x > 1.0d) {\n                        Calc.fail('domain')\n                    }\n                    return Calc.finite(deg ? Math.toDegrees(Math.asin(x)) : Math.asin(x))\n                case 'acos':\n                    if (x < -1.0d || x > 1.0d) {\n                        Calc.fail('domain')\n                    }\n                    return Calc.finite(deg ? Math.toDegrees(Math.acos(x)) : Math.acos(x))\n                case 'atan':\n                    return Calc.finite(deg ? Math.toDegrees(Math.atan(x)) : Math.atan(x))\n                case 'sinh':\n                    return Calc.finite(Math.sinh(x))\n                case 'cosh':\n                    return Calc.finite(Math.cosh(x))\n                case 'tanh':\n                    return Calc.finite(Math.tanh(x))\n                case 'asinh':\n                    double ax = Math.abs(x)\n                    double asinhValue\n                    if (ax > 1e154d) {\n                        asinhValue = Math.log(ax) + Math.log(2.0d)\n                    } else if (ax < 1e-154d) {\n                        asinhValue = ax\n                    } else {\n                        asinhValue = Math.log(ax + Math.sqrt(ax * ax + 1.0d))\n                    }\n                    return Calc.finite(Math.copySign(asinhValue, x))\n                case 'acosh':\n                    if (x < 1.0d) {\n                        Calc.fail('domain')\n                    }\n                    double acoshValue\n                    if (x > 1e154d) {\n                        acoshValue = Math.log(x) + Math.log(2.0d)\n                    } else {\n                        acoshValue = Math.log(x + Math.sqrt(x * x - 1.0d))\n                    }\n                    return Calc.finite(acoshValue)\n                case 'atanh':\n                    if (x <= -1.0d || x >= 1.0d) {\n                        Calc.fail('domain')\n                    }\n                    return Calc.finite(0.5d * Math.log((1.0d + x) / (1.0d - x)))\n                case 'floor':\n                    return Calc.finite(Math.floor(x))\n                case 'ceil':\n                    return Calc.finite(Math.ceil(x))\n                case 'round':\n                    if (x >= 0.0d) {\n                        return Calc.finite(Math.floor(x + 0.5d))\n                    }\n                    return Calc.finite(Math.ceil(x - 0.5d))\n                default:\n                    Calc.fail('syntax')\n                    return 0.0d\n            }\n        }\n    }\n\n    static double evaluate(String expr, double ans, boolean deg) {\n        List<Token> tokens = tokenize(expr)\n        return new Parser(tokens, ans, deg).parse()\n    }\n\n    static String formatNumber(double value) {\n        if (value == 0.0d) {\n            return '0'\n        }\n        return Double.toString(value)\n    }\n\n    // -----------------------------------------------------------------------\n    // CLI\n    // -----------------------------------------------------------------------\n\n    static int runStdin(boolean deg, double ans) {\n        try {\n            BufferedReader reader = new BufferedReader(new InputStreamReader(System.in))\n            String raw\n            while ((raw = reader.readLine()) != null) {\n                String line = raw.trim()\n                if (line.isEmpty()) {\n                    break\n                }\n                if (line.startsWith('#')) {\n                    String[] parts = line.split('\\\\s+')\n                    String directive = parts[0].toLowerCase()\n                    if (directive == '#deg') {\n                        deg = true\n                    } else if (directive == '#rad') {\n                        deg = false\n                    } else if (directive == '#ans' && parts.length >= 2) {\n                        try {\n                            ans = Double.parseDouble(parts[1])\n                        } catch (NumberFormatException e) {\n                            // Ignore a malformed directive value.\n                        }\n                    }\n                    continue\n                }\n                try {\n                    double result = evaluate(line, ans, deg)\n                    System.out.println(formatNumber(result))\n                    ans = result\n                } catch (CalcError exc) {\n                    System.out.println('Error: ' + exc.kind)\n                }\n                System.out.flush()\n            }\n        } catch (IOException e) {\n            // Treat a read failure as EOF.\n        }\n        return 0\n    }\n\n    static int runMain(String[] argv) {\n        boolean deg = false\n        double ans = 0.0d\n        List<String> positional = new ArrayList<>()\n        int i = 0\n        try {\n            while (i < argv.length) {\n                String arg = argv[i]\n                if (arg == '--deg') {\n                    deg = true\n                } else if (arg == '--rad') {\n                    deg = false\n                } else if (arg == '--ans') {\n                    if (i + 1 >= argv.length) {\n                        fail('syntax')\n                    }\n                    i++\n                    try {\n                        ans = Double.parseDouble(argv[i])\n                    } catch (NumberFormatException e) {\n                        fail('syntax')\n                    }\n                } else if (arg == '--help' || arg == '-h') {\n                    System.out.println('Usage: groovy calc.groovy [--deg] [--rad] [--ans N] <expr>')\n                    return 0\n                } else {\n                    positional.add(arg)\n                }\n                i++\n            }\n        } catch (CalcError exc) {\n            System.err.println('Error: ' + exc.kind)\n            return 1\n        }\n\n        if (positional.isEmpty()) {\n            return runStdin(deg, ans)\n        }\n\n        String expr = positional.join(' ')\n        try {\n            double result = evaluate(expr, ans, deg)\n            System.out.println(formatNumber(result))\n        } catch (CalcError exc) {\n            System.err.println('Error: ' + exc.kind)\n            return 1\n        }\n        return 0\n    }\n\n    static void main(String[] argv) {\n        System.exit(runMain(argv))\n    }\n}\n\nCalc.main(args)\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": null,
      "tio": "groovy",
      "local": "groovy"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "py -3 run.py",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Java",
    "slug": "java",
    "status": "done",
    "source": "Calc.java",
    "sourceText": "import java.io.BufferedReader;\nimport java.io.IOException;\nimport java.io.InputStreamReader;\nimport java.util.ArrayList;\nimport java.util.List;\n\n/** Polycalc engineering calculator - stdlib-only Java 17 implementation. */\npublic final class Calc {\n\n    static final class CalcError extends RuntimeException {\n        final String kind;\n\n        CalcError(String kind) {\n            super(kind);\n            this.kind = kind;\n        }\n    }\n\n    static CalcError fail(String kind) {\n        throw new CalcError(kind);\n    }\n\n    static double finite(double x) {\n        if (!Double.isFinite(x)) {\n            fail(\"overflow\");\n        }\n        return x;\n    }\n\n    // -----------------------------------------------------------------------\n    // Tokenizer\n    // -----------------------------------------------------------------------\n\n    enum Kind {\n        NUMBER, IDENT, OP, LPAREN, RPAREN, BANG, PERCENT, EOF\n    }\n\n    static final class Token {\n        final Kind kind;\n        final String value;\n\n        Token(Kind kind, String value) {\n            this.kind = kind;\n            this.value = value;\n        }\n    }\n\n    static boolean isDigit(char ch) {\n        return ch >= '0' && ch <= '9';\n    }\n\n    static boolean isIdentStart(char ch) {\n        return Character.isLetter(ch) || ch == '_';\n    }\n\n    static boolean isIdentPart(char ch) {\n        return Character.isLetterOrDigit(ch) || ch == '_';\n    }\n\n    static List<Token> tokenize(String src) {\n        List<Token> tokens = new ArrayList<>();\n        int i = 0;\n        int n = src.length();\n        while (i < n) {\n            char ch = src.charAt(i);\n            if (ch == ' ' || ch == '\\t' || ch == '\\r' || ch == '\\n' || ch == '\\f' || ch == '\\u000B') {\n                i++;\n                continue;\n            }\n            if (isDigit(ch) || (ch == '.' && i + 1 < n && isDigit(src.charAt(i + 1)))) {\n                int start = i;\n                while (i < n && isDigit(src.charAt(i))) {\n                    i++;\n                }\n                if (i < n && src.charAt(i) == '.') {\n                    i++;\n                    while (i < n && isDigit(src.charAt(i))) {\n                        i++;\n                    }\n                }\n                // Exponent only if e/E followed by optional sign and at least one digit.\n                if (i < n && (src.charAt(i) == 'e' || src.charAt(i) == 'E')) {\n                    int j = i + 1;\n                    if (j < n && (src.charAt(j) == '+' || src.charAt(j) == '-')) {\n                        j++;\n                    }\n                    if (j < n && isDigit(src.charAt(j))) {\n                        i = j + 1;\n                        while (i < n && isDigit(src.charAt(i))) {\n                            i++;\n                        }\n                    }\n                }\n                tokens.add(new Token(Kind.NUMBER, src.substring(start, i)));\n                continue;\n            }\n            if (isIdentStart(ch)) {\n                int start = i;\n                while (i < n && isIdentPart(src.charAt(i))) {\n                    i++;\n                }\n                tokens.add(new Token(Kind.IDENT, src.substring(start, i)));\n                continue;\n            }\n            if (ch == '+' || ch == '-' || ch == '*' || ch == '/' || ch == '^') {\n                tokens.add(new Token(Kind.OP, String.valueOf(ch)));\n                i++;\n                continue;\n            }\n            if (ch == '(') {\n                tokens.add(new Token(Kind.LPAREN, \"(\"));\n                i++;\n                continue;\n            }\n            if (ch == ')') {\n                tokens.add(new Token(Kind.RPAREN, \")\"));\n                i++;\n                continue;\n            }\n            if (ch == '!') {\n                tokens.add(new Token(Kind.BANG, \"!\"));\n                i++;\n                continue;\n            }\n            if (ch == '%') {\n                tokens.add(new Token(Kind.PERCENT, \"%\"));\n                i++;\n                continue;\n            }\n            fail(\"syntax\");\n        }\n        tokens.add(new Token(Kind.EOF, \"\"));\n        return tokens;\n    }\n\n    // -----------------------------------------------------------------------\n    // Parser / evaluator\n    // -----------------------------------------------------------------------\n\n    static boolean isConstant(String name) {\n        return name.equals(\"pi\") || name.equals(\"e\") || name.equals(\"tau\") || name.equals(\"phi\");\n    }\n\n    static double constantValue(String name) {\n        switch (name) {\n            case \"pi\":\n                return Math.PI;\n            case \"e\":\n                return Math.E;\n            case \"tau\":\n                return Math.PI * 2.0;\n            case \"phi\":\n                return (1.0 + Math.sqrt(5.0)) / 2.0;\n            default:\n                fail(\"syntax\");\n                return 0.0;\n        }\n    }\n\n    static boolean isFunction(String name) {\n        switch (name) {\n            case \"sqrt\": case \"cbrt\": case \"abs\": case \"ln\": case \"log\": case \"log2\":\n            case \"exp\": case \"sin\": case \"cos\": case \"tan\": case \"asin\": case \"acos\":\n            case \"atan\": case \"sinh\": case \"cosh\": case \"tanh\": case \"asinh\":\n            case \"acosh\": case \"atanh\": case \"floor\": case \"ceil\": case \"round\":\n                return true;\n            default:\n                return false;\n        }\n    }\n\n    static double factorial(double x) {\n        if (!Double.isFinite(x)) {\n            fail(\"overflow\");\n        }\n        if (x < 0 || x != Math.floor(x)) {\n            fail(\"domain\");\n        }\n        if (x > 170) {\n            fail(\"overflow\");\n        }\n        double result = 1.0;\n        int n = (int) x;\n        for (int k = 2; k <= n; k++) {\n            result *= k;\n        }\n        return finite(result);\n    }\n\n    static double power(double base, double exponent) {\n        if (base == 0.0 && exponent < 0) {\n            fail(\"domain\");\n        }\n        if (base < 0 && exponent != Math.floor(exponent)) {\n            fail(\"domain\");\n        }\n        double result = Math.pow(base, exponent);\n        if (Double.isNaN(result)) {\n            fail(\"domain\");\n        }\n        return finite(result);\n    }\n\n    static final class Parser {\n        final List<Token> tokens;\n        int pos = 0;\n        final double ans;\n        final boolean deg;\n\n        Parser(List<Token> tokens, double ans, boolean deg) {\n            this.tokens = tokens;\n            this.ans = ans;\n            this.deg = deg;\n        }\n\n        Token peek() {\n            return tokens.get(pos);\n        }\n\n        Token advance() {\n            Token tok = tokens.get(pos);\n            pos++;\n            return tok;\n        }\n\n        boolean peekOp(String op) {\n            Token tok = peek();\n            return tok.kind == Kind.OP && tok.value.equals(op);\n        }\n\n        double parse() {\n            if (peek().kind == Kind.EOF) {\n                fail(\"syntax\");\n            }\n            double value = parseAdd();\n            if (peek().kind != Kind.EOF) {\n                fail(\"syntax\");\n            }\n            return finite(value);\n        }\n\n        double parseAdd() {\n            double value = parseMul();\n            while (peekOp(\"+\") || peekOp(\"-\")) {\n                String op = advance().value;\n                double rhs = parseMul();\n                if (op.equals(\"+\")) {\n                    value = finite(value + rhs);\n                } else {\n                    value = finite(value - rhs);\n                }\n            }\n            return value;\n        }\n\n        double parseMul() {\n            double value = parseUnary();\n            while (true) {\n                Token tok = peek();\n                if (tok.kind == Kind.OP && (tok.value.equals(\"*\") || tok.value.equals(\"/\"))) {\n                    String op = advance().value;\n                    double rhs = parseUnary();\n                    if (op.equals(\"*\")) {\n                        value = finite(value * rhs);\n                    } else {\n                        if (rhs == 0.0) {\n                            fail(\"division by zero\");\n                        }\n                        value = finite(value / rhs);\n                    }\n                } else if (tok.kind == Kind.IDENT && tok.value.equals(\"mod\")) {\n                    advance();\n                    double rhs = parseUnary();\n                    if (rhs == 0.0) {\n                        fail(\"division by zero\");\n                    }\n                    value = finite(value % rhs);\n                } else if (tok.kind == Kind.LPAREN\n                        || (tok.kind == Kind.IDENT && !tok.value.equals(\"mod\"))) {\n                    // Implicit multiplication.\n                    double rhs = parseUnary();\n                    value = finite(value * rhs);\n                } else {\n                    break;\n                }\n            }\n            return value;\n        }\n\n        double parseUnary() {\n            Token tok = peek();\n            if (tok.kind == Kind.OP && (tok.value.equals(\"+\") || tok.value.equals(\"-\"))) {\n                advance();\n                double value = parseUnary();\n                return tok.value.equals(\"-\") ? finite(-value) : value;\n            }\n            return parsePower();\n        }\n\n        double parsePower() {\n            double base = parsePostfix();\n            if (peekOp(\"^\")) {\n                advance();\n                double exponent = parseUnary();\n                return power(base, exponent);\n            }\n            return base;\n        }\n\n        double parsePostfix() {\n            double value = parsePrimary();\n            while (true) {\n                Token tok = peek();\n                if (tok.kind == Kind.BANG) {\n                    advance();\n                    value = factorial(value);\n                } else if (tok.kind == Kind.PERCENT) {\n                    advance();\n                    value = finite(value / 100.0);\n                } else {\n                    break;\n                }\n            }\n            return value;\n        }\n\n        double parsePrimary() {\n            Token tok = peek();\n            if (tok.kind == Kind.NUMBER) {\n                advance();\n                try {\n                    return finite(Double.parseDouble(tok.value));\n                } catch (NumberFormatException e) {\n                    fail(\"syntax\");\n                }\n            }\n            if (tok.kind == Kind.LPAREN) {\n                advance();\n                double value = parseAdd();\n                if (peek().kind != Kind.RPAREN) {\n                    fail(\"syntax\");\n                }\n                advance();\n                return value;\n            }\n            if (tok.kind == Kind.IDENT) {\n                String name = tok.value;\n                if (name.equals(\"ans\")) {\n                    advance();\n                    return finite(ans);\n                }\n                if (isConstant(name)) {\n                    advance();\n                    return constantValue(name);\n                }\n                if (isFunction(name)) {\n                    advance();\n                    if (peek().kind != Kind.LPAREN) {\n                        fail(\"syntax\");\n                    }\n                    advance();\n                    double arg = parseAdd();\n                    if (peek().kind != Kind.RPAREN) {\n                        fail(\"syntax\");\n                    }\n                    advance();\n                    return call(name, arg);\n                }\n                fail(\"syntax\");\n            }\n            fail(\"syntax\");\n            return 0.0;\n        }\n\n        double call(String name, double x) {\n            switch (name) {\n                case \"sqrt\":\n                    if (x < 0) {\n                        fail(\"domain\");\n                    }\n                    return finite(Math.sqrt(x));\n                case \"cbrt\":\n                    return finite(Math.cbrt(x));\n                case \"abs\":\n                    return finite(Math.abs(x));\n                case \"ln\":\n                    if (x <= 0) {\n                        fail(\"domain\");\n                    }\n                    return finite(Math.log(x));\n                case \"log\":\n                    if (x <= 0) {\n                        fail(\"domain\");\n                    }\n                    return finite(Math.log10(x));\n                case \"log2\":\n                    if (x <= 0) {\n                        fail(\"domain\");\n                    }\n                    return finite(Math.log(x) / Math.log(2.0));\n                case \"exp\":\n                    return finite(Math.exp(x));\n                case \"sin\":\n                    return finite(Math.sin(deg ? Math.toRadians(x) : x));\n                case \"cos\":\n                    return finite(Math.cos(deg ? Math.toRadians(x) : x));\n                case \"tan\":\n                    return finite(Math.tan(deg ? Math.toRadians(x) : x));\n                case \"asin\":\n                    if (x < -1 || x > 1) {\n                        fail(\"domain\");\n                    }\n                    return finite(deg ? Math.toDegrees(Math.asin(x)) : Math.asin(x));\n                case \"acos\":\n                    if (x < -1 || x > 1) {\n                        fail(\"domain\");\n                    }\n                    return finite(deg ? Math.toDegrees(Math.acos(x)) : Math.acos(x));\n                case \"atan\":\n                    return finite(deg ? Math.toDegrees(Math.atan(x)) : Math.atan(x));\n                case \"sinh\":\n                    return finite(Math.sinh(x));\n                case \"cosh\":\n                    return finite(Math.cosh(x));\n                case \"tanh\":\n                    return finite(Math.tanh(x));\n                case \"asinh\":\n                    return finite(Math.copySign(\n                            Math.log(Math.abs(x) + Math.sqrt(x * x + 1.0)), x));\n                case \"acosh\":\n                    if (x < 1) {\n                        fail(\"domain\");\n                    }\n                    return finite(Math.log(x + Math.sqrt(x * x - 1.0)));\n                case \"atanh\":\n                    if (x <= -1 || x >= 1) {\n                        fail(\"domain\");\n                    }\n                    return finite(0.5 * Math.log((1.0 + x) / (1.0 - x)));\n                case \"floor\":\n                    return finite(Math.floor(x));\n                case \"ceil\":\n                    return finite(Math.ceil(x));\n                case \"round\":\n                    if (x >= 0) {\n                        return finite(Math.floor(x + 0.5));\n                    }\n                    return finite(Math.ceil(x - 0.5));\n                default:\n                    fail(\"syntax\");\n                    return 0.0;\n            }\n        }\n    }\n\n    static double evaluate(String expr, double ans, boolean deg) {\n        List<Token> tokens = tokenize(expr);\n        return new Parser(tokens, ans, deg).parse();\n    }\n\n    static String formatNumber(double value) {\n        if (value == 0.0) {\n            return \"0\";\n        }\n        return Double.toString(value);\n    }\n\n    // -----------------------------------------------------------------------\n    // CLI\n    // -----------------------------------------------------------------------\n\n    static int runStdin(boolean deg, double ans) {\n        try {\n            BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));\n            String raw;\n            while ((raw = reader.readLine()) != null) {\n                String line = raw.trim();\n                if (line.isEmpty()) {\n                    break;\n                }\n                if (line.startsWith(\"#\")) {\n                    String[] parts = line.trim().split(\"\\\\s+\");\n                    String directive = parts[0].toLowerCase();\n                    if (directive.equals(\"#deg\")) {\n                        deg = true;\n                    } else if (directive.equals(\"#rad\")) {\n                        deg = false;\n                    } else if (directive.equals(\"#ans\") && parts.length >= 2) {\n                        try {\n                            ans = Double.parseDouble(parts[1]);\n                        } catch (NumberFormatException e) {\n                            // ignore malformed directive value\n                        }\n                    }\n                    continue;\n                }\n                try {\n                    double result = evaluate(line, ans, deg);\n                    System.out.println(formatNumber(result));\n                    ans = result;\n                } catch (CalcError exc) {\n                    System.out.println(\"Error: \" + exc.kind);\n                }\n                System.out.flush();\n            }\n        } catch (IOException e) {\n            // treat as EOF\n        }\n        return 0;\n    }\n\n    static int runMain(String[] argv) {\n        boolean deg = false;\n        double ans = 0.0;\n        List<String> positional = new ArrayList<>();\n        int i = 0;\n        try {\n            while (i < argv.length) {\n                String arg = argv[i];\n                if (arg.equals(\"--deg\")) {\n                    deg = true;\n                } else if (arg.equals(\"--rad\")) {\n                    deg = false;\n                } else if (arg.equals(\"--ans\")) {\n                    if (i + 1 >= argv.length) {\n                        fail(\"syntax\");\n                    }\n                    i++;\n                    try {\n                        ans = Double.parseDouble(argv[i]);\n                    } catch (NumberFormatException e) {\n                        fail(\"syntax\");\n                    }\n                } else if (arg.equals(\"--help\") || arg.equals(\"-h\")) {\n                    System.out.println(\"Usage: java Calc [--deg] [--ans N] <expr>\");\n                    return 0;\n                } else {\n                    positional.add(arg);\n                }\n                i++;\n            }\n        } catch (CalcError exc) {\n            System.err.println(\"Error: \" + exc.kind);\n            return 1;\n        }\n\n        if (positional.isEmpty()) {\n            return runStdin(deg, ans);\n        }\n\n        String expr = String.join(\" \", positional);\n        try {\n            double result = evaluate(expr, ans, deg);\n            System.out.println(formatNumber(result));\n        } catch (CalcError exc) {\n            System.err.println(\"Error: \" + exc.kind);\n            return 1;\n        }\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        System.exit(runMain(args));\n    }\n}\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "java",
      "tio": "java-openjdk",
      "local": "java"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "java -cp . Calc",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "JavaScript",
    "slug": "javascript",
    "status": "done",
    "source": "calc.js",
    "sourceText": "'use strict';\n\n// Polycalc engineering calculator — dependency-free Node.js implementation.\n\nconst fs = require('fs');\n\nclass CalcError extends Error {\n  constructor(kind) {\n    super(kind);\n    this.kind = kind;\n  }\n}\n\nfunction fail(kind) {\n  throw new CalcError(kind);\n}\n\nconst CONSTANTS = {\n  pi: Math.PI,\n  e: Math.E,\n  tau: 2 * Math.PI,\n  phi: (1 + Math.sqrt(5)) / 2,\n};\n\nconst FUNCTIONS = new Set([\n  'sqrt', 'cbrt', 'abs', 'ln', 'log', 'log2', 'exp',\n  'sin', 'cos', 'tan', 'asin', 'acos', 'atan',\n  'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',\n  'floor', 'ceil', 'round',\n]);\n\nfunction isConstantName(name) {\n  return name === 'ans' || Object.prototype.hasOwnProperty.call(CONSTANTS, name);\n}\n\n// --- Tokenizer -------------------------------------------------------------\n\nfunction isDigit(ch) {\n  return ch >= '0' && ch <= '9';\n}\n\nfunction isIdentStart(ch) {\n  return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_';\n}\n\nfunction isIdentPart(ch) {\n  return isIdentStart(ch) || isDigit(ch);\n}\n\nfunction tokenize(input) {\n  const tokens = [];\n  let i = 0;\n  const n = input.length;\n\n  while (i < n) {\n    const ch = input[i];\n\n    if (ch === ' ' || ch === '\\t' || ch === '\\r' || ch === '\\n') {\n      i++;\n      continue;\n    }\n\n    // Number: digits with optional fraction and optional exponent.\n    if (isDigit(ch) || (ch === '.' && i + 1 < n && isDigit(input[i + 1]))) {\n      const start = i;\n      while (i < n && isDigit(input[i])) i++;\n      if (i < n && input[i] === '.') {\n        i++;\n        while (i < n && isDigit(input[i])) i++;\n      }\n      // Exponent only when e/E is followed by optional sign and at least one digit.\n      if (i < n && (input[i] === 'e' || input[i] === 'E')) {\n        let j = i + 1;\n        if (j < n && (input[j] === '+' || input[j] === '-')) j++;\n        if (j < n && isDigit(input[j])) {\n          i = j;\n          while (i < n && isDigit(input[i])) i++;\n        }\n      }\n      const text = input.slice(start, i);\n      const value = Number(text);\n      if (!Number.isFinite(value)) fail('overflow');\n      tokens.push({ type: 'number', value });\n      continue;\n    }\n\n    if (isIdentStart(ch)) {\n      const start = i;\n      i++;\n      while (i < n && isIdentPart(input[i])) i++;\n      tokens.push({ type: 'ident', value: input.slice(start, i) });\n      continue;\n    }\n\n    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' ||\n        ch === '^' || ch === '!' || ch === '%' || ch === '(' || ch === ')') {\n      tokens.push({ type: ch, value: ch });\n      i++;\n      continue;\n    }\n\n    fail('syntax');\n  }\n\n  return tokens;\n}\n\n// --- Evaluation helpers ----------------------------------------------------\n\nfunction checkFinite(v) {\n  if (!Number.isFinite(v)) fail('overflow');\n  return v;\n}\n\nfunction factorial(x) {\n  if (x < 0 || !Number.isInteger(x)) fail('domain');\n  if (x > 170) fail('overflow');\n  let r = 1;\n  for (let k = 2; k <= x; k++) {\n    r *= k;\n    if (!Number.isFinite(r)) fail('overflow');\n  }\n  return r;\n}\n\nfunction callFunction(name, x, ctx) {\n  let r;\n  switch (name) {\n    case 'sqrt':\n      if (x < 0) fail('domain');\n      r = Math.sqrt(x);\n      break;\n    case 'cbrt':\n      if (Math.cbrt) {\n        r = Math.cbrt(x);\n      } else {\n        r = x === 0 ? 0 : Math.sign(x) * Math.pow(Math.abs(x), 1 / 3);\n      }\n      break;\n    case 'abs':\n      r = Math.abs(x);\n      break;\n    case 'ln':\n      if (x <= 0) fail('domain');\n      r = Math.log(x);\n      break;\n    case 'log':\n      if (x <= 0) fail('domain');\n      r = Math.log10 ? Math.log10(x) : Math.log(x) / Math.LN10;\n      break;\n    case 'log2':\n      if (x <= 0) fail('domain');\n      r = Math.log2 ? Math.log2(x) : Math.log(x) / Math.LN2;\n      break;\n    case 'exp':\n      r = Math.exp(x);\n      break;\n    case 'sin':\n      r = Math.sin(ctx.deg ? x * Math.PI / 180 : x);\n      break;\n    case 'cos':\n      r = Math.cos(ctx.deg ? x * Math.PI / 180 : x);\n      break;\n    case 'tan':\n      r = Math.tan(ctx.deg ? x * Math.PI / 180 : x);\n      break;\n    case 'asin':\n      if (x < -1 || x > 1) fail('domain');\n      r = Math.asin(x);\n      if (ctx.deg) r = r * 180 / Math.PI;\n      break;\n    case 'acos':\n      if (x < -1 || x > 1) fail('domain');\n      r = Math.acos(x);\n      if (ctx.deg) r = r * 180 / Math.PI;\n      break;\n    case 'atan':\n      r = Math.atan(x);\n      if (ctx.deg) r = r * 180 / Math.PI;\n      break;\n    case 'sinh':\n      r = Math.sinh(x);\n      break;\n    case 'cosh':\n      r = Math.cosh(x);\n      break;\n    case 'tanh':\n      r = Math.tanh(x);\n      break;\n    case 'asinh':\n      if (Math.asinh) {\n        r = Math.asinh(x);\n      } else {\n        r = Math.log(x + Math.sqrt(x * x + 1));\n      }\n      break;\n    case 'acosh':\n      if (x < 1) fail('domain');\n      if (Math.acosh) {\n        r = Math.acosh(x);\n      } else {\n        r = Math.log(x + Math.sqrt(x * x - 1));\n      }\n      break;\n    case 'atanh':\n      if (x <= -1 || x >= 1) fail('domain');\n      if (Math.atanh) {\n        r = Math.atanh(x);\n      } else {\n        r = 0.5 * Math.log((1 + x) / (1 - x));\n      }\n      break;\n    case 'floor':\n      r = Math.floor(x);\n      break;\n    case 'ceil':\n      r = Math.ceil(x);\n      break;\n    case 'round':\n      r = x >= 0 ? Math.floor(x + 0.5) : -Math.floor(-x + 0.5);\n      break;\n    default:\n      fail('syntax');\n  }\n  return checkFinite(r);\n}\n\n// --- Parser / evaluator ----------------------------------------------------\n\nclass Parser {\n  constructor(tokens, ctx) {\n    this.tokens = tokens;\n    this.pos = 0;\n    this.ctx = ctx;\n  }\n\n  peek() {\n    return this.pos < this.tokens.length ? this.tokens[this.pos] : null;\n  }\n\n  next() {\n    return this.tokens[this.pos++];\n  }\n\n  parse() {\n    if (this.tokens.length === 0) fail('syntax');\n    const value = this.parseExpr();\n    if (this.pos < this.tokens.length) fail('syntax');\n    return value;\n  }\n\n  parseExpr() {\n    let value = this.parseTerm();\n    for (;;) {\n      const tok = this.peek();\n      if (!tok || (tok.type !== '+' && tok.type !== '-')) break;\n      this.next();\n      const rhs = this.parseTerm();\n      value = tok.type === '+'\n        ? checkFinite(value + rhs)\n        : checkFinite(value - rhs);\n    }\n    return value;\n  }\n\n  parseTerm() {\n    let value = this.parseUnary();\n    for (;;) {\n      const tok = this.peek();\n      if (!tok) break;\n\n      if (tok.type === '*' || tok.type === '/') {\n        this.next();\n        const rhs = this.parseUnary();\n        if (tok.type === '*') {\n          value = checkFinite(value * rhs);\n        } else {\n          if (rhs === 0) fail('division by zero');\n          value = checkFinite(value / rhs);\n        }\n      } else if (tok.type === 'ident' && tok.value === 'mod') {\n        this.next();\n        const rhs = this.parseUnary();\n        if (rhs === 0) fail('division by zero');\n        value = checkFinite(value % rhs);\n      } else if (this.isImplicitMultiplication(tok)) {\n        const rhs = this.parseUnary();\n        value = checkFinite(value * rhs);\n      } else {\n        break;\n      }\n    }\n    return value;\n  }\n\n  isImplicitMultiplication(tok) {\n    const prev = this.pos > 0 ? this.tokens[this.pos - 1] : null;\n    if (!prev) return false;\n    const leftOk = prev.type === 'number' || prev.type === ')' ||\n      (prev.type === 'ident' && isConstantName(prev.value));\n    if (!leftOk) return false;\n    const rightOk = tok.type === '(' ||\n      (tok.type === 'ident' && (isConstantName(tok.value) || FUNCTIONS.has(tok.value)));\n    return rightOk;\n  }\n\n  parseUnary() {\n    const tok = this.peek();\n    if (tok && (tok.type === '+' || tok.type === '-')) {\n      this.next();\n      const value = this.parseUnary();\n      return tok.type === '-' ? checkFinite(-value) : value;\n    }\n    return this.parsePower();\n  }\n\n  parsePower() {\n    const base = this.parsePostfix();\n    const tok = this.peek();\n    if (tok && tok.type === '^') {\n      this.next();\n      const exp = this.parseUnary();\n      if (base === 0 && exp < 0) fail('domain');\n      if (base < 0 && !Number.isInteger(exp)) fail('domain');\n      const r = Math.pow(base, exp);\n      return checkFinite(r);\n    }\n    return base;\n  }\n\n  parsePostfix() {\n    let value = this.parsePrimary();\n    for (;;) {\n      const tok = this.peek();\n      if (!tok || (tok.type !== '!' && tok.type !== '%')) break;\n      this.next();\n      if (tok.type === '!') {\n        value = factorial(value);\n      } else {\n        value = checkFinite(value / 100);\n      }\n    }\n    return value;\n  }\n\n  parsePrimary() {\n    const tok = this.peek();\n    if (!tok) fail('syntax');\n\n    if (tok.type === 'number') {\n      this.next();\n      return tok.value;\n    }\n\n    if (tok.type === '(') {\n      this.next();\n      const value = this.parseExpr();\n      const close = this.peek();\n      if (!close || close.type !== ')') fail('syntax');\n      this.next();\n      return value;\n    }\n\n    if (tok.type === 'ident') {\n      const name = tok.value;\n      if (isConstantName(name)) {\n        this.next();\n        return name === 'ans' ? this.ctx.ans : CONSTANTS[name];\n      }\n      if (FUNCTIONS.has(name)) {\n        this.next();\n        const open = this.peek();\n        if (!open || open.type !== '(') fail('syntax');\n        this.next();\n        const arg = this.parseExpr();\n        const close = this.peek();\n        if (!close || close.type !== ')') fail('syntax');\n        this.next();\n        return callFunction(name, arg, this.ctx);\n      }\n      fail('syntax');\n    }\n\n    fail('syntax');\n  }\n}\n\nfunction evaluate(expr, ctx) {\n  const tokens = tokenize(expr);\n  const parser = new Parser(tokens, ctx);\n  return parser.parse();\n}\n\nfunction formatNumber(value) {\n  if (Object.is(value, -0)) value = 0;\n  return String(value);\n}\n\n// --- CLI -------------------------------------------------------------------\n\nfunction parseAnsValue(text) {\n  const value = Number(text);\n  if (Number.isNaN(value)) fail('syntax');\n  if (!Number.isFinite(value)) fail('overflow');\n  return value;\n}\n\nfunction runStdin(ctx) {\n  let input = '';\n  try {\n    input = fs.readFileSync(0, 'utf8');\n  } catch (e) {\n    input = '';\n  }\n  const lines = input.split(/\\r?\\n/);\n  const out = [];\n\n  for (const rawLine of lines) {\n    const line = rawLine.trim();\n    if (line === '') break;\n\n    if (line.startsWith('#')) {\n      const parts = line.slice(1).trim().split(/\\s+/);\n      const directive = parts[0];\n      if (directive === 'deg') {\n        ctx.deg = true;\n      } else if (directive === 'rad') {\n        ctx.deg = false;\n      } else if (directive === 'ans' && parts.length > 1) {\n        try {\n          ctx.ans = parseAnsValue(parts[1]);\n        } catch (e) {\n          // Ignore invalid #ans directives.\n        }\n      }\n      continue;\n    }\n\n    try {\n      const value = evaluate(line, ctx);\n      out.push(formatNumber(value));\n      ctx.ans = value;\n    } catch (e) {\n      if (e instanceof CalcError) {\n        out.push(`Error: ${e.kind}`);\n      } else {\n        out.push('Error: syntax');\n      }\n    }\n  }\n\n  if (out.length > 0) {\n    process.stdout.write(out.join('\\n') + '\\n');\n  }\n}\n\nfunction main() {\n  const args = process.argv.slice(2);\n  const ctx = { deg: false, ans: 0 };\n  const positional = [];\n\n  for (let i = 0; i < args.length; i++) {\n    const arg = args[i];\n    if (arg === '--deg') {\n      ctx.deg = true;\n    } else if (arg === '--rad') {\n      ctx.deg = false;\n    } else if (arg === '--ans') {\n      if (i + 1 >= args.length) {\n        process.stderr.write('Error: syntax\\n');\n        process.exit(1);\n      }\n      try {\n        ctx.ans = parseAnsValue(args[++i]);\n      } catch (e) {\n        process.stderr.write(`Error: ${e instanceof CalcError ? e.kind : 'syntax'}\\n`);\n        process.exit(1);\n      }\n    } else if (arg === '--help') {\n      process.stdout.write('Usage: node calc.js [--deg] [--ans <number>] \"<expr>\"\\n');\n      process.exit(0);\n    } else {\n      positional.push(arg);\n    }\n  }\n\n  if (positional.length === 0) {\n    runStdin(ctx);\n    process.exit(0);\n  }\n\n  const expr = positional.join(' ');\n  try {\n    const value = evaluate(expr, ctx);\n    process.stdout.write(formatNumber(value) + '\\n');\n    process.exit(0);\n  } catch (e) {\n    const kind = e instanceof CalcError ? e.kind : 'syntax';\n    process.stderr.write(`Error: ${kind}\\n`);\n    process.exit(1);\n  }\n}\n\nmain();\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "javascript",
      "tio": "javascript-node",
      "local": "javascript"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "node calc.js",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Lua",
    "slug": "lua",
    "status": "done",
    "source": "calc.lua",
    "sourceText": "-- Polycalc expression evaluator for Lua 5.4 (standard library only).\n--\n-- Usage:\n--   lua calc.lua [--deg|--rad] [--ans <number>] <expression>\n--   lua calc.lua [--deg|--rad] [--ans <number>]        (stdin mode)\n\nlocal math_huge = math.huge\nlocal LN2 = math.log(2)\nlocal DEG_TO_RAD = math.pi / 180\nlocal RAD_TO_DEG = 180 / math.pi\n\nlocal USAGE = \"Usage: lua calc.lua [--deg|--rad] [--ans <number>] [expression]\"\n\nlocal CONSTANTS = {\n  pi = math.pi,\n  e = math.exp(1),\n  tau = 2 * math.pi,\n  phi = (1 + math.sqrt(5)) / 2,\n}\n\nlocal CONSTANT_NAMES = {\n  pi = true,\n  e = true,\n  tau = true,\n  phi = true,\n  ans = true,\n}\n\nlocal FUNCTION_NAMES = {\n  sqrt = true,\n  cbrt = true,\n  abs = true,\n  ln = true,\n  log = true,\n  log2 = true,\n  exp = true,\n  sin = true,\n  cos = true,\n  tan = true,\n  asin = true,\n  acos = true,\n  atan = true,\n  sinh = true,\n  cosh = true,\n  tanh = true,\n  asinh = true,\n  acosh = true,\n  atanh = true,\n  floor = true,\n  ceil = true,\n  round = true,\n}\n\n-- ---------------------------------------------------------------------------\n-- Errors and numeric helpers\n-- ---------------------------------------------------------------------------\n\nlocal function raise_error(kind)\n  error({ kind = kind }, 0)\nend\n\nlocal function syntax_error()\n  raise_error(\"syntax\")\nend\n\nlocal function is_finite(value)\n  return value == value and value ~= math_huge and value ~= -math_huge\nend\n\nlocal function check_finite(value)\n  if not is_finite(value) then\n    raise_error(\"overflow\")\n  end\n  if value == 0 then\n    return 0.0\n  end\n  return value + 0.0\nend\n\nlocal function error_kind(err)\n  if type(err) == \"table\" and type(err.kind) == \"string\" then\n    return err.kind\n  end\n  return \"syntax\"\nend\n\n-- ---------------------------------------------------------------------------\n-- Tokenizer\n-- ---------------------------------------------------------------------------\n\nlocal function is_digit(byte)\n  return byte ~= nil and byte >= 48 and byte <= 57\nend\n\nlocal function is_alpha(byte)\n  return byte ~= nil\n    and ((byte >= 65 and byte <= 90)\n      or (byte >= 97 and byte <= 122)\n      or byte == 95)\nend\n\nlocal function is_alphanumeric(byte)\n  return is_digit(byte) or is_alpha(byte)\nend\n\nlocal function tokenize(source)\n  local tokens = {}\n  local count = 0\n  local i = 1\n  local length = #source\n\n  local function add(token)\n    count = count + 1\n    tokens[count] = token\n  end\n\n  while i <= length do\n    local byte = string.byte(source, i)\n\n    if byte == 32 or byte == 9 or byte == 10 or byte == 13 or byte == 11 or byte == 12 then\n      i = i + 1\n    elseif (byte >= 48 and byte <= 57) or byte == 46 then\n      local start = i\n      local has_digits = false\n\n      while i <= length and is_digit(string.byte(source, i)) do\n        i = i + 1\n        has_digits = true\n      end\n\n      if i <= length and string.byte(source, i) == 46 then\n        i = i + 1\n        while i <= length and is_digit(string.byte(source, i)) do\n          i = i + 1\n          has_digits = true\n        end\n      end\n\n      if not has_digits then\n        syntax_error()\n      end\n\n      -- An exponent starts only when e/E is followed by an optional sign and\n      -- at least one digit. Otherwise the number ends before e/E.\n      if i <= length then\n        local marker = string.byte(source, i)\n        if marker == 101 or marker == 69 then\n          local j = i + 1\n          local next_byte = j <= length and string.byte(source, j) or nil\n          if next_byte == 43 or next_byte == 45 then\n            j = j + 1\n            next_byte = j <= length and string.byte(source, j) or nil\n          end\n          if is_digit(next_byte) then\n            i = j\n            while i <= length and is_digit(string.byte(source, i)) do\n              i = i + 1\n            end\n          end\n        end\n      end\n\n      local text = string.sub(source, start, i - 1)\n      if string.sub(text, 1, 1) == \".\" then\n        text = \"0\" .. text\n      end\n      text = string.gsub(text, \"%.([eE])\", \".0%1\")\n      if string.sub(text, -1) == \".\" then\n        text = text .. \"0\"\n      end\n\n      local value = tonumber(text)\n      if value == nil then\n        syntax_error()\n      end\n      if not is_finite(value) then\n        raise_error(\"overflow\")\n      end\n      add({ kind = \"number\", value = value + 0.0 })\n    elseif is_alpha(byte) then\n      local start = i\n      while i <= length and is_alphanumeric(string.byte(source, i)) do\n        i = i + 1\n      end\n      local name = string.sub(source, start, i - 1)\n      if name == \"mod\" then\n        add({ kind = \"op\", value = \"mod\" })\n      elseif FUNCTION_NAMES[name] then\n        add({ kind = \"ident\", value = name, category = \"function\" })\n      elseif CONSTANT_NAMES[name] then\n        add({ kind = \"ident\", value = name, category = \"constant\" })\n      else\n        syntax_error()\n      end\n    else\n      local char = string.sub(source, i, i)\n      if char == \"+\" or char == \"-\" or char == \"*\" or char == \"/\" or char == \"^\" then\n        add({ kind = \"op\", value = char })\n        i = i + 1\n      elseif char == \"(\" then\n        add({ kind = \"lparen\" })\n        i = i + 1\n      elseif char == \")\" then\n        add({ kind = \"rparen\" })\n        i = i + 1\n      elseif char == \"!\" then\n        add({ kind = \"bang\" })\n        i = i + 1\n      elseif char == \"%\" then\n        add({ kind = \"percent\" })\n        i = i + 1\n      else\n        syntax_error()\n      end\n    end\n  end\n\n  add({ kind = \"eof\" })\n  return tokens\nend\n\n-- ---------------------------------------------------------------------------\n-- Parser\n-- ---------------------------------------------------------------------------\n\nlocal Parser = {}\nParser.__index = Parser\n\nfunction Parser.new(tokens)\n  return setmetatable({ tokens = tokens, pos = 1 }, Parser)\nend\n\nfunction Parser:peek()\n  return self.tokens[self.pos]\nend\n\nfunction Parser:advance()\n  local token = self.tokens[self.pos]\n  self.pos = self.pos + 1\n  return token\nend\n\nfunction Parser:parse_primary()\n  local token = self:peek()\n\n  if token.kind == \"number\" then\n    self:advance()\n    return { kind = \"number\", value = token.value }\n  elseif token.kind == \"ident\" then\n    self:advance()\n    if token.category == \"function\" then\n      if self:peek().kind ~= \"lparen\" then\n        syntax_error()\n      end\n      self:advance()\n      local argument = self:parse_add()\n      if self:peek().kind ~= \"rparen\" then\n        syntax_error()\n      end\n      self:advance()\n      return { kind = \"call\", name = token.value, arg = argument }\n    end\n    return { kind = \"constant\", name = token.value }\n  elseif token.kind == \"lparen\" then\n    self:advance()\n    local expression = self:parse_add()\n    if self:peek().kind ~= \"rparen\" then\n      syntax_error()\n    end\n    self:advance()\n    return expression\n  end\n\n  syntax_error()\nend\n\nfunction Parser:parse_postfix()\n  local node = self:parse_primary()\n  while true do\n    local token = self:peek()\n    if token.kind == \"bang\" then\n      self:advance()\n      node = { kind = \"postfix\", op = \"!\", operand = node }\n    elseif token.kind == \"percent\" then\n      self:advance()\n      node = { kind = \"postfix\", op = \"%\", operand = node }\n    else\n      break\n    end\n  end\n  return node\nend\n\nfunction Parser:parse_power()\n  local base = self:parse_postfix()\n  local token = self:peek()\n  if token.kind == \"op\" and token.value == \"^\" then\n    self:advance()\n    local exponent = self:parse_unary()\n    return { kind = \"binary\", op = \"^\", left = base, right = exponent }\n  end\n  return base\nend\n\nfunction Parser:parse_unary()\n  local token = self:peek()\n  if token.kind == \"op\" and (token.value == \"+\" or token.value == \"-\") then\n    self:advance()\n    local operand = self:parse_unary()\n    return { kind = \"unary\", op = token.value, operand = operand }\n  end\n  return self:parse_power()\nend\n\nfunction Parser:parse_mul()\n  local left = self:parse_unary()\n  while true do\n    local token = self:peek()\n    if token.kind == \"op\"\n      and (token.value == \"*\" or token.value == \"/\" or token.value == \"mod\")\n    then\n      self:advance()\n      local right = self:parse_unary()\n      left = { kind = \"binary\", op = token.value, left = left, right = right }\n    elseif token.kind == \"lparen\" or token.kind == \"ident\" then\n      -- Implicit multiplication: number/constant/paren followed by a\n      -- constant, function, or opening parenthesis.\n      local right = self:parse_unary()\n      left = { kind = \"binary\", op = \"*\", left = left, right = right }\n    else\n      break\n    end\n  end\n  return left\nend\n\nfunction Parser:parse_add()\n  local left = self:parse_mul()\n  while true do\n    local token = self:peek()\n    if token.kind == \"op\" and (token.value == \"+\" or token.value == \"-\") then\n      self:advance()\n      local right = self:parse_mul()\n      left = { kind = \"binary\", op = token.value, left = left, right = right }\n    else\n      break\n    end\n  end\n  return left\nend\n\nfunction Parser:parse()\n  local node = self:parse_add()\n  if self:peek().kind ~= \"eof\" then\n    syntax_error()\n  end\n  return node\nend\n\n-- ---------------------------------------------------------------------------\n-- Functions and operators\n-- ---------------------------------------------------------------------------\n\nlocal function cbrt(value)\n  if value == 0 then\n    return 0.0\n  end\n  local sign = 1\n  local magnitude = value\n  if value < 0 then\n    sign = -1\n    magnitude = -value\n  end\n  local root = magnitude ^ (1 / 3)\n  -- One Newton step improves accuracy for exact cubes.\n  root = root - (root * root * root - magnitude) / (3 * root * root)\n  return sign * root\nend\n\nlocal function sinh(value)\n  if value == 0 then\n    return 0.0\n  end\n  if math.abs(value) < 1e-5 then\n    return value + value * value * value / 6\n  end\n  return (math.exp(value) - math.exp(-value)) / 2\nend\n\nlocal function cosh(value)\n  if value == 0 then\n    return 1.0\n  end\n  if math.abs(value) < 1e-5 then\n    return 1 + value * value / 2\n  end\n  return (math.exp(value) + math.exp(-value)) / 2\nend\n\nlocal function tanh(value)\n  if value == 0 then\n    return 0.0\n  end\n  local magnitude = math.abs(value)\n  if magnitude > 20 then\n    return value > 0 and 1.0 or -1.0\n  end\n  if magnitude < 1e-5 then\n    return value - value * value * value / 3\n  end\n  local e2x = math.exp(2 * value)\n  return (e2x - 1) / (e2x + 1)\nend\n\nlocal function asinh(value)\n  if value == 0 then\n    return 0.0\n  end\n  local sign = 1\n  local magnitude = value\n  if value < 0 then\n    sign = -1\n    magnitude = -value\n  end\n  if magnitude < 1e-5 then\n    return value - value * value * value / 6\n  end\n  if magnitude > 1e150 then\n    return sign * (math.log(magnitude) + LN2)\n  end\n  return sign * math.log(magnitude + math.sqrt(magnitude * magnitude + 1))\nend\n\nlocal function acosh(value)\n  if value < 1 then\n    raise_error(\"domain\")\n  end\n  if value == 1 then\n    return 0.0\n  end\n  if value > 1e150 then\n    return math.log(value) + LN2\n  end\n  local radicand = value * value - 1\n  if radicand < 0 then\n    radicand = 0\n  end\n  return math.log(value + math.sqrt(radicand))\nend\n\nlocal function atanh(value)\n  if value <= -1 or value >= 1 then\n    raise_error(\"domain\")\n  end\n  if value == 0 then\n    return 0.0\n  end\n  if math.abs(value) < 1e-5 then\n    return value + value * value * value / 3\n  end\n  return 0.5 * math.log((1 + value) / (1 - value))\nend\n\nlocal function factorial(value)\n  if value < 0 or value ~= math.floor(value) then\n    raise_error(\"domain\")\n  end\n  if value > 170 then\n    raise_error(\"overflow\")\n  end\n  local result = 1.0\n  local limit = math.tointeger(value)\n  for i = 2, limit do\n    result = result * i\n  end\n  return check_finite(result)\nend\n\nlocal function apply_binary(operator, left, right)\n  if operator == \"+\" then\n    return check_finite(left + right)\n  elseif operator == \"-\" then\n    return check_finite(left - right)\n  elseif operator == \"*\" then\n    return check_finite(left * right)\n  elseif operator == \"/\" then\n    if right == 0 then\n      raise_error(\"division by zero\")\n    end\n    return check_finite(left / right)\n  elseif operator == \"mod\" then\n    if right == 0 then\n      raise_error(\"division by zero\")\n    end\n    return check_finite(math.fmod(left, right))\n  elseif operator == \"^\" then\n    if left == 0 then\n      if right == 0 then\n        return 1.0\n      end\n      if right < 0 then\n        raise_error(\"domain\")\n      end\n    elseif left < 0 and right ~= math.floor(right) then\n      raise_error(\"domain\")\n    end\n    return check_finite(left ^ right)\n  end\n  syntax_error()\nend\n\nlocal function apply_unary(operator, value)\n  if operator == \"-\" then\n    return check_finite(-value)\n  end\n  return check_finite(value)\nend\n\nlocal function apply_function(name, value, state)\n  local result\n\n  if name == \"sqrt\" then\n    if value < 0 then\n      raise_error(\"domain\")\n    end\n    result = math.sqrt(value)\n  elseif name == \"cbrt\" then\n    result = cbrt(value)\n  elseif name == \"abs\" then\n    result = math.abs(value)\n  elseif name == \"ln\" then\n    if value <= 0 then\n      raise_error(\"domain\")\n    end\n    result = math.log(value)\n  elseif name == \"log\" then\n    if value <= 0 then\n      raise_error(\"domain\")\n    end\n    result = math.log(value, 10)\n  elseif name == \"log2\" then\n    if value <= 0 then\n      raise_error(\"domain\")\n    end\n    result = math.log(value, 2)\n  elseif name == \"exp\" then\n    result = math.exp(value)\n  elseif name == \"sin\" then\n    if state.angle == \"deg\" then\n      value = value * DEG_TO_RAD\n    end\n    result = math.sin(value)\n  elseif name == \"cos\" then\n    if state.angle == \"deg\" then\n      value = value * DEG_TO_RAD\n    end\n    result = math.cos(value)\n  elseif name == \"tan\" then\n    if state.angle == \"deg\" then\n      value = value * DEG_TO_RAD\n    end\n    result = math.tan(value)\n  elseif name == \"asin\" then\n    if value < -1 or value > 1 then\n      raise_error(\"domain\")\n    end\n    result = math.asin(value)\n    if state.angle == \"deg\" then\n      result = result * RAD_TO_DEG\n    end\n  elseif name == \"acos\" then\n    if value < -1 or value > 1 then\n      raise_error(\"domain\")\n    end\n    result = math.acos(value)\n    if state.angle == \"deg\" then\n      result = result * RAD_TO_DEG\n    end\n  elseif name == \"atan\" then\n    result = math.atan(value)\n    if state.angle == \"deg\" then\n      result = result * RAD_TO_DEG\n    end\n  elseif name == \"sinh\" then\n    result = sinh(value)\n  elseif name == \"cosh\" then\n    result = cosh(value)\n  elseif name == \"tanh\" then\n    result = tanh(value)\n  elseif name == \"asinh\" then\n    result = asinh(value)\n  elseif name == \"acosh\" then\n    result = acosh(value)\n  elseif name == \"atanh\" then\n    result = atanh(value)\n  elseif name == \"floor\" then\n    result = math.floor(value)\n  elseif name == \"ceil\" then\n    result = math.ceil(value)\n  elseif name == \"round\" then\n    local sign = value < 0 and -1 or 1\n    local magnitude = math.abs(value)\n    local whole = math.floor(magnitude)\n    if magnitude - whole >= 0.5 then\n      whole = whole + 1\n    end\n    result = sign * whole\n  else\n    syntax_error()\n  end\n\n  return check_finite(result)\nend\n\n-- ---------------------------------------------------------------------------\n-- Evaluator\n-- ---------------------------------------------------------------------------\n\nlocal function evaluate_node(node, state)\n  local kind = node.kind\n\n  if kind == \"number\" then\n    return node.value\n  elseif kind == \"constant\" then\n    if node.name == \"ans\" then\n      return state.ans + 0.0\n    end\n    return CONSTANTS[node.name]\n  elseif kind == \"unary\" then\n    local value = evaluate_node(node.operand, state)\n    return apply_unary(node.op, value)\n  elseif kind == \"binary\" then\n    local left = evaluate_node(node.left, state)\n    local right = evaluate_node(node.right, state)\n    return apply_binary(node.op, left, right)\n  elseif kind == \"postfix\" then\n    local value = evaluate_node(node.operand, state)\n    if node.op == \"!\" then\n      return factorial(value)\n    end\n    return check_finite(value / 100)\n  elseif kind == \"call\" then\n    local argument = evaluate_node(node.arg, state)\n    return apply_function(node.name, argument, state)\n  end\n\n  syntax_error()\nend\n\nlocal function evaluate_expression(expression, angle_mode, ans)\n  local tokens = tokenize(expression)\n  local parser = Parser.new(tokens)\n  local ast = parser:parse()\n  local state = { angle = angle_mode, ans = ans }\n  return evaluate_node(ast, state)\nend\n\n-- ---------------------------------------------------------------------------\n-- Formatting and CLI\n-- ---------------------------------------------------------------------------\n\nlocal function format_number(value)\n  if value == 0 then\n    return \"0\"\n  end\n  return string.format(\"%.15g\", value)\nend\n\nlocal function trim(text)\n  return (text:gsub(\"^%s+\", \"\"):gsub(\"%s+$\", \"\"))\nend\n\nlocal function parse_ans_value(text)\n  local value = tonumber(text)\n  if value == nil then\n    syntax_error()\n  end\n  if not is_finite(value) then\n    raise_error(\"overflow\")\n  end\n  if value == 0 then\n    return 0.0\n  end\n  return value + 0.0\nend\n\nlocal function handle_directive(line, state)\n  local command, rest = line:match(\"^#(%S+)%s*(.*)$\")\n  if not command then\n    return\n  end\n  command = command:lower()\n  if command == \"deg\" then\n    state.angle = \"deg\"\n  elseif command == \"rad\" then\n    state.angle = \"rad\"\n  elseif command == \"ans\" then\n    local value = tonumber(rest)\n    if value ~= nil and is_finite(value) then\n      if value == 0 then\n        state.ans = 0.0\n      else\n        state.ans = value + 0.0\n      end\n    end\n  end\nend\n\nlocal function run_stdin(state)\n  io.stdout:setvbuf(\"line\")\n  for line in io.lines() do\n    line = line:gsub(\"\\r$\", \"\")\n    local trimmed = trim(line)\n    if trimmed == \"\" then\n      break\n    end\n    if trimmed:sub(1, 1) == \"#\" then\n      handle_directive(trimmed, state)\n    else\n      local ok, result = pcall(evaluate_expression, trimmed, state.angle, state.ans)\n      if ok then\n        io.stdout:write(format_number(result) .. \"\\n\")\n        state.ans = result\n      else\n        io.stdout:write(\"Error: \" .. error_kind(result) .. \"\\n\")\n      end\n    end\n  end\n  return 0\nend\n\nlocal function fail_single_shot(err)\n  io.stderr:write(\"Error: \" .. error_kind(err) .. \"\\n\")\n  io.stderr:flush()\n  return 1\nend\n\nlocal function main()\n  local angle_mode = \"rad\"\n  local ans = 0.0\n  local expression = nil\n  local show_help = false\n\n  local i = 1\n  while i <= #arg do\n    local argument = arg[i]\n    if argument == \"--deg\" then\n      angle_mode = \"deg\"\n    elseif argument == \"--rad\" then\n      angle_mode = \"rad\"\n    elseif argument == \"--help\" then\n      show_help = true\n    elseif argument == \"--ans\" then\n      i = i + 1\n      local value = arg[i]\n      if value == nil then\n        return fail_single_shot({ kind = \"syntax\" })\n      end\n      local ok, parsed = pcall(parse_ans_value, value)\n      if not ok then\n        return fail_single_shot(parsed)\n      end\n      ans = parsed\n    elseif argument:sub(1, 6) == \"--ans=\" then\n      local ok, parsed = pcall(parse_ans_value, argument:sub(7))\n      if not ok then\n        return fail_single_shot(parsed)\n      end\n      ans = parsed\n    else\n      if expression ~= nil then\n        return fail_single_shot({ kind = \"syntax\" })\n      end\n      expression = argument\n    end\n    i = i + 1\n  end\n\n  if show_help then\n    io.stdout:write(USAGE .. \"\\n\")\n    io.stdout:flush()\n    return 0\n  end\n\n  if expression == nil then\n    local state = { angle = angle_mode, ans = ans }\n    local code = run_stdin(state)\n    io.stdout:flush()\n    return code\n  end\n\n  local ok, result = pcall(evaluate_expression, expression, angle_mode, ans)\n  if ok then\n    io.stdout:write(format_number(result) .. \"\\n\")\n    io.stdout:flush()\n    return 0\n  end\n  return fail_single_shot(result)\nend\n\nos.exit(main())\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "lua",
      "tio": "lua",
      "local": "lua"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "lua calc.lua",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Perl",
    "slug": "perl",
    "status": "done",
    "source": "calc.pl",
    "sourceText": "#!/usr/bin/env perl\n#\n# Polycalc engineering calculator - stdlib-only Perl 5 implementation.\n#\n# Hand-written tokenizer and recursive-descent parser supporting the full\n# Polycalc v1 expression language, single-shot CLI mode, and stdin mode.\nuse strict;\nuse warnings;\n\nuse POSIX qw(\n    fmod floor ceil isinf isnan\n    asin acos atan\n    sinh cosh tanh asinh acosh atanh\n    cbrt tan\n);\n\nmy %CONSTANTS = (\n    pi  => 3.14159265358979323846,\n    e   => 2.71828182845904523536,\n    tau => 6.28318530717958647692,\n    phi => (1.0 + sqrt(5.0)) / 2.0,\n);\n\nmy %FUNCTIONS = map { $_ => 1 } qw(\n    sqrt cbrt abs ln log log2 exp\n    sin cos tan asin acos atan\n    sinh cosh tanh asinh acosh atanh\n    floor ceil round\n);\n\nmy $NUMBER_RE = qr/\\A(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?\\z/;\n\n# ---------------------------------------------------------------------------\n# Errors and numeric helpers\n# ---------------------------------------------------------------------------\n\nsub fail {\n    my ($kind) = @_;\n    die { kind => $kind };\n}\n\nsub finite {\n    my ($value) = @_;\n    fail('overflow') if isnan($value) || isinf($value);\n    return $value;\n}\n\nsub factorial {\n    my ($x) = @_;\n    fail('domain') if $x < 0 || $x != floor($x);\n    fail('overflow') if $x > 170;\n    my $result = 1.0;\n    for (my $i = 2; $i <= $x; $i++) {\n        $result *= $i;\n    }\n    return finite($result);\n}\n\nsub power {\n    my ($base, $exponent) = @_;\n    fail('domain') if $base == 0 && $exponent < 0;\n    fail('domain') if $base < 0 && $exponent != floor($exponent);\n    my $result = eval { $base ** $exponent };\n    fail('domain') if $@;\n    return finite($result);\n}\n\n# ---------------------------------------------------------------------------\n# Tokenizer\n# ---------------------------------------------------------------------------\n\nsub tokenize {\n    my ($src) = @_;\n    my @tokens;\n    my $length = length $src;\n    my $i = 0;\n\n    while ($i < $length) {\n        my $ch = substr($src, $i, 1);\n        if ($ch =~ /[ \\t\\r\\n\\f\\x0b]/) {\n            $i++;\n            next;\n        }\n\n        my $rest = substr($src, $i);\n\n        # Number: decimal literal, with exponent only when e/E is followed by\n        # an optional sign and at least one digit. Otherwise the number ends\n        # before the e (so \"2e\" is 2 * e).\n        if ($rest =~ /\\A((?:\\d+(?:\\.\\d*)?|\\.\\d+))/) {\n            my $number = $1;\n            my $after = substr($src, $i + length($number));\n            if ($after =~ /\\A[eE][+-]?\\d/) {\n                $after =~ /\\A([eE][+-]?\\d+)/;\n                $number .= $1;\n            }\n            push @tokens, ['NUMBER', $number];\n            $i += length($number);\n            next;\n        }\n\n        if ($rest =~ /\\A([A-Za-z_][A-Za-z0-9_]*)/) {\n            push @tokens, ['IDENT', $1];\n            $i += length($1);\n            next;\n        }\n\n        if ($rest =~ /\\A([+\\-*\\/^])/) {\n            push @tokens, ['OP', $1];\n            $i++;\n            next;\n        }\n\n        if ($ch eq '(') {\n            push @tokens, ['LPAREN', $ch];\n            $i++;\n            next;\n        }\n        if ($ch eq ')') {\n            push @tokens, ['RPAREN', $ch];\n            $i++;\n            next;\n        }\n        if ($ch eq '!') {\n            push @tokens, ['BANG', $ch];\n            $i++;\n            next;\n        }\n        if ($ch eq '%') {\n            push @tokens, ['PERCENT', $ch];\n            $i++;\n            next;\n        }\n\n        fail('syntax');\n    }\n\n    push @tokens, ['EOF', ''];\n    return \\@tokens;\n}\n\n# ---------------------------------------------------------------------------\n# Parser / evaluator\n# ---------------------------------------------------------------------------\n\nsub new_parser {\n    my ($tokens, $ans, $deg) = @_;\n    return {\n        tokens => $tokens,\n        pos    => 0,\n        ans    => $ans,\n        deg    => $deg ? 1 : 0,\n    };\n}\n\nsub peek {\n    my ($self) = @_;\n    return $self->{tokens}[$self->{pos}];\n}\n\nsub advance {\n    my ($self) = @_;\n    my $tok = $self->{tokens}[$self->{pos}];\n    $self->{pos}++;\n    return $tok;\n}\n\nsub parse_expression {\n    my ($self) = @_;\n    fail('syntax') if peek($self)->[0] eq 'EOF';\n    my $value = parse_add($self);\n    fail('syntax') if peek($self)->[0] ne 'EOF';\n    return finite($value);\n}\n\nsub parse_add {\n    my ($self) = @_;\n    my $value = parse_mul($self);\n    while (1) {\n        my $tok = peek($self);\n        last unless $tok->[0] eq 'OP' && ($tok->[1] eq '+' || $tok->[1] eq '-');\n        my $op = advance($self)->[1];\n        my $rhs = parse_mul($self);\n        $value = $op eq '+' ? finite($value + $rhs) : finite($value - $rhs);\n    }\n    return $value;\n}\n\nsub parse_mul {\n    my ($self) = @_;\n    my $value = parse_unary($self);\n    while (1) {\n        my $tok = peek($self);\n        if ($tok->[0] eq 'OP' && ($tok->[1] eq '*' || $tok->[1] eq '/')) {\n            my $op = advance($self)->[1];\n            my $rhs = parse_unary($self);\n            if ($op eq '*') {\n                $value = finite($value * $rhs);\n            }\n            else {\n                fail('division by zero') if $rhs == 0;\n                $value = finite($value / $rhs);\n            }\n        }\n        elsif ($tok->[0] eq 'IDENT' && $tok->[1] eq 'mod') {\n            advance($self);\n            my $rhs = parse_unary($self);\n            fail('division by zero') if $rhs == 0;\n            $value = finite(fmod($value, $rhs));\n        }\n        elsif ($tok->[0] eq 'LPAREN'\n            || ($tok->[0] eq 'IDENT' && $tok->[1] ne 'mod'))\n        {\n            # Implicit multiplication: 2pi, 2(3+4), (1+2)(3+4), 2sin(...).\n            my $rhs = parse_unary($self);\n            $value = finite($value * $rhs);\n        }\n        else {\n            last;\n        }\n    }\n    return $value;\n}\n\nsub parse_unary {\n    my ($self) = @_;\n    my $tok = peek($self);\n    if ($tok->[0] eq 'OP' && ($tok->[1] eq '+' || $tok->[1] eq '-')) {\n        my $op = advance($self)->[1];\n        my $value = parse_unary($self);\n        return $op eq '-' ? finite(-$value) : $value;\n    }\n    return parse_power($self);\n}\n\nsub parse_power {\n    my ($self) = @_;\n    my $base = parse_postfix($self);\n    my $tok = peek($self);\n    if ($tok->[0] eq 'OP' && $tok->[1] eq '^') {\n        advance($self);\n        my $exponent = parse_unary($self);\n        return power($base, $exponent);\n    }\n    return $base;\n}\n\nsub parse_postfix {\n    my ($self) = @_;\n    my $value = parse_primary($self);\n    while (1) {\n        my $tok = peek($self);\n        if ($tok->[0] eq 'BANG') {\n            advance($self);\n            $value = factorial($value);\n        }\n        elsif ($tok->[0] eq 'PERCENT') {\n            advance($self);\n            $value = finite($value / 100.0);\n        }\n        else {\n            last;\n        }\n    }\n    return $value;\n}\n\nsub parse_primary {\n    my ($self) = @_;\n    my $tok = peek($self);\n\n    if ($tok->[0] eq 'NUMBER') {\n        advance($self);\n        my $value = $tok->[1] + 0.0;\n        return finite($value);\n    }\n\n    if ($tok->[0] eq 'LPAREN') {\n        advance($self);\n        my $value = parse_add($self);\n        fail('syntax') unless peek($self)->[0] eq 'RPAREN';\n        advance($self);\n        return $value;\n    }\n\n    if ($tok->[0] eq 'IDENT') {\n        my $name = $tok->[1];\n        if ($name eq 'ans') {\n            advance($self);\n            return finite($self->{ans});\n        }\n        if (exists $CONSTANTS{$name}) {\n            advance($self);\n            return $CONSTANTS{$name};\n        }\n        if ($FUNCTIONS{$name}) {\n            advance($self);\n            fail('syntax') unless peek($self)->[0] eq 'LPAREN';\n            advance($self);\n            my $arg = parse_add($self);\n            fail('syntax') unless peek($self)->[0] eq 'RPAREN';\n            advance($self);\n            return call_function($name, $arg, $self->{deg});\n        }\n        fail('syntax');\n    }\n\n    fail('syntax');\n}\n\nsub call_function {\n    my ($name, $x, $deg) = @_;\n\n    if ($name eq 'sqrt') {\n        fail('domain') if $x < 0;\n        return finite(sqrt($x));\n    }\n    if ($name eq 'cbrt') {\n        return finite(cbrt($x));\n    }\n    if ($name eq 'abs') {\n        return finite(abs($x));\n    }\n    if ($name eq 'ln') {\n        fail('domain') if $x <= 0;\n        return finite(log($x));\n    }\n    if ($name eq 'log') {\n        fail('domain') if $x <= 0;\n        return finite(log($x) / log(10.0));\n    }\n    if ($name eq 'log2') {\n        fail('domain') if $x <= 0;\n        return finite(log($x) / log(2.0));\n    }\n    if ($name eq 'exp') {\n        return finite(exp($x));\n    }\n    if ($name eq 'sin' || $name eq 'cos' || $name eq 'tan') {\n        my $rad = $deg ? $x * 3.14159265358979323846 / 180.0 : $x;\n        my $result = $name eq 'sin' ? sin($rad)\n                   : $name eq 'cos' ? cos($rad)\n                   : tan($rad);\n        return finite($result);\n    }\n    if ($name eq 'asin' || $name eq 'acos' || $name eq 'atan') {\n        if (($name eq 'asin' || $name eq 'acos') && ($x < -1 || $x > 1)) {\n            fail('domain');\n        }\n        my $result = $name eq 'asin' ? asin($x)\n                   : $name eq 'acos' ? acos($x)\n                   : atan($x);\n        if ($deg) {\n            $result = $result * 180.0 / 3.14159265358979323846;\n        }\n        return finite($result);\n    }\n    if ($name eq 'sinh') {\n        return finite(sinh($x));\n    }\n    if ($name eq 'cosh') {\n        return finite(cosh($x));\n    }\n    if ($name eq 'tanh') {\n        return finite(tanh($x));\n    }\n    if ($name eq 'asinh') {\n        return finite(asinh($x));\n    }\n    if ($name eq 'acosh') {\n        fail('domain') if $x < 1;\n        return finite(acosh($x));\n    }\n    if ($name eq 'atanh') {\n        fail('domain') if $x <= -1 || $x >= 1;\n        return finite(atanh($x));\n    }\n    if ($name eq 'floor') {\n        return finite(floor($x));\n    }\n    if ($name eq 'ceil') {\n        return finite(ceil($x));\n    }\n    if ($name eq 'round') {\n        my $result = $x >= 0 ? floor($x + 0.5) : -floor(-$x + 0.5);\n        return finite($result);\n    }\n\n    fail('syntax');\n}\n\nsub evaluate {\n    my ($expr, $ans, $deg) = @_;\n    my $tokens = tokenize($expr);\n    my $parser = new_parser($tokens, $ans, $deg);\n    return parse_expression($parser);\n}\n\nsub evaluate_safe {\n    my ($expr, $ans, $deg) = @_;\n    my $result = eval { evaluate($expr, $ans, $deg) };\n    my $err = $@;\n    if ($err) {\n        if (ref($err) eq 'HASH' && exists $err->{kind}) {\n            return (undef, $err->{kind});\n        }\n        die $err;\n    }\n    return ($result, undef);\n}\n\n# ---------------------------------------------------------------------------\n# Formatting and CLI\n# ---------------------------------------------------------------------------\n\nsub format_number {\n    my ($value) = @_;\n    $value = 0 if $value == 0;    # normalize negative zero\n    return sprintf('%.17g', $value);\n}\n\nsub parse_number_arg {\n    my ($text) = @_;\n    return undef unless defined $text && $text =~ $NUMBER_RE;\n    return $text + 0.0;\n}\n\nsub run_stdin {\n    my ($deg, $ans) = @_;\n    $| = 1;\n    while (my $line = <STDIN>) {\n        $line =~ s/^\\s+//;\n        $line =~ s/\\s+$//;\n        last if $line eq '';\n\n        if ($line =~ /^#/) {\n            my @parts = split ' ', $line;\n            my $directive = lc($parts[0] // '');\n            if ($directive eq '#deg') {\n                $deg = 1;\n            }\n            elsif ($directive eq '#rad') {\n                $deg = 0;\n            }\n            elsif ($directive eq '#ans' && @parts >= 2) {\n                my $parsed = parse_number_arg($parts[1]);\n                $ans = $parsed if defined $parsed;\n            }\n            next;\n        }\n\n        my ($result, $error) = evaluate_safe($line, $ans, $deg);\n        if (defined $error) {\n            print \"Error: $error\\n\";\n        }\n        else {\n            print format_number($result), \"\\n\";\n            $ans = $result;\n        }\n    }\n    return 0;\n}\n\nsub main {\n    my @argv = @_;\n    my $deg = 0;\n    my $ans = 0.0;\n    my @positional;\n\n    my $i = 0;\n    while ($i < @argv) {\n        my $arg = $argv[$i];\n        if ($arg eq '--deg') {\n            $deg = 1;\n        }\n        elsif ($arg eq '--rad') {\n            $deg = 0;\n        }\n        elsif ($arg eq '--ans') {\n            if ($i + 1 >= @argv) {\n                print STDERR \"Error: syntax\\n\";\n                return 1;\n            }\n            $i++;\n            my $parsed = parse_number_arg($argv[$i]);\n            if (!defined $parsed) {\n                print STDERR \"Error: syntax\\n\";\n                return 1;\n            }\n            $ans = $parsed;\n        }\n        elsif ($arg eq '--help' || $arg eq '-h') {\n            print \"Usage: perl calc.pl [--deg|--rad] [--ans N] <expr>\\n\";\n            return 0;\n        }\n        else {\n            push @positional, $arg;\n        }\n        $i++;\n    }\n\n    return run_stdin($deg, $ans) unless @positional;\n\n    my $expr = join ' ', @positional;\n    my ($result, $error) = evaluate_safe($expr, $ans, $deg);\n    if (defined $error) {\n        print STDERR \"Error: $error\\n\";\n        return 1;\n    }\n    print format_number($result), \"\\n\";\n    return 0;\n}\n\nexit(main(@ARGV));\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "perl",
      "tio": "perl",
      "local": "perl"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "perl calc.pl",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "PHP",
    "slug": "php",
    "status": "done",
    "source": "calc.php",
    "sourceText": "<?php\n\ndeclare(strict_types=1);\n\n/**\n * Polycalc engineering calculator — stdlib-only PHP 8 implementation.\n *\n * Tokenizer, recursive-descent parser, and evaluator with single-shot and\n * stdin (line-oriented) CLI modes.\n */\n\nconst CONSTANTS = [\n    'pi' => M_PI,\n    'e' => M_E,\n    'tau' => M_PI * 2.0,\n    'phi' => 1.6180339887498949,\n];\n\nconst FUNCTIONS = [\n    'sqrt' => true,\n    'cbrt' => true,\n    'abs' => true,\n    'ln' => true,\n    'log' => true,\n    'log2' => true,\n    'exp' => true,\n    'sin' => true,\n    'cos' => true,\n    'tan' => true,\n    'asin' => true,\n    'acos' => true,\n    'atan' => true,\n    'sinh' => true,\n    'cosh' => true,\n    'tanh' => true,\n    'asinh' => true,\n    'acosh' => true,\n    'atanh' => true,\n    'floor' => true,\n    'ceil' => true,\n    'round' => true,\n];\n\nfinal class CalcError extends \\Exception\n{\n    public function __construct(public readonly string $kind)\n    {\n        parent::__construct($kind);\n    }\n}\n\nfunction fail(string $kind): never\n{\n    throw new CalcError($kind);\n}\n\nfunction finite(float $value): float\n{\n    if (!is_finite($value)) {\n        fail('overflow');\n    }\n\n    return $value;\n}\n\nfunction isInteger(float $value): bool\n{\n    return is_finite($value) && floor($value) == $value;\n}\n\n// ---------------------------------------------------------------------------\n// Tokenizer\n// ---------------------------------------------------------------------------\n\nfinal class Token\n{\n    public function __construct(\n        public readonly string $kind,\n        public readonly string $value,\n    ) {\n    }\n}\n\nfunction isDigit(string $ch): bool\n{\n    return $ch >= '0' && $ch <= '9';\n}\n\nfunction isIdentStart(string $ch): bool\n{\n    return ($ch >= 'a' && $ch <= 'z')\n        || ($ch >= 'A' && $ch <= 'Z')\n        || $ch === '_';\n}\n\nfunction isIdentPart(string $ch): bool\n{\n    return isIdentStart($ch) || isDigit($ch);\n}\n\n/**\n * @return list<Token>\n */\nfunction tokenize(string $src): array\n{\n    $tokens = [];\n    $i = 0;\n    $n = strlen($src);\n\n    while ($i < $n) {\n        $ch = $src[$i];\n\n        if ($ch === ' ' || $ch === \"\\t\" || $ch === \"\\r\" || $ch === \"\\n\"\n            || $ch === \"\\f\" || $ch === \"\\v\") {\n            $i++;\n            continue;\n        }\n\n        if (isDigit($ch) || ($ch === '.' && $i + 1 < $n && isDigit($src[$i + 1]))) {\n            $start = $i;\n            while ($i < $n && isDigit($src[$i])) {\n                $i++;\n            }\n            if ($i < $n && $src[$i] === '.') {\n                $i++;\n                while ($i < $n && isDigit($src[$i])) {\n                    $i++;\n                }\n            }\n            // e/E starts an exponent only when followed by an optional sign\n            // and at least one digit; otherwise it remains the constant e.\n            if ($i < $n && ($src[$i] === 'e' || $src[$i] === 'E')) {\n                $j = $i + 1;\n                if ($j < $n && ($src[$j] === '+' || $src[$j] === '-')) {\n                    $j++;\n                }\n                if ($j < $n && isDigit($src[$j])) {\n                    $i = $j + 1;\n                    while ($i < $n && isDigit($src[$i])) {\n                        $i++;\n                    }\n                }\n            }\n            $tokens[] = new Token('NUMBER', substr($src, $start, $i - $start));\n            continue;\n        }\n\n        if (isIdentStart($ch)) {\n            $start = $i;\n            while ($i < $n && isIdentPart($src[$i])) {\n                $i++;\n            }\n            $tokens[] = new Token('IDENT', substr($src, $start, $i - $start));\n            continue;\n        }\n\n        if ($ch === '+' || $ch === '-' || $ch === '*' || $ch === '/' || $ch === '^') {\n            $tokens[] = new Token('OP', $ch);\n            $i++;\n            continue;\n        }\n\n        if ($ch === '(') {\n            $tokens[] = new Token('LPAREN', $ch);\n            $i++;\n            continue;\n        }\n\n        if ($ch === ')') {\n            $tokens[] = new Token('RPAREN', $ch);\n            $i++;\n            continue;\n        }\n\n        if ($ch === '!') {\n            $tokens[] = new Token('BANG', $ch);\n            $i++;\n            continue;\n        }\n\n        if ($ch === '%') {\n            $tokens[] = new Token('PERCENT', $ch);\n            $i++;\n            continue;\n        }\n\n        fail('syntax');\n    }\n\n    $tokens[] = new Token('EOF', '');\n\n    return $tokens;\n}\n\n// ---------------------------------------------------------------------------\n// Math helpers\n// ---------------------------------------------------------------------------\n\nfunction factorial(float $x): float\n{\n    if (!is_finite($x)) {\n        fail('overflow');\n    }\n    if ($x < 0.0 || $x != floor($x)) {\n        fail('domain');\n    }\n    if ($x > 170.0) {\n        fail('overflow');\n    }\n\n    $result = 1.0;\n    $limit = (int) $x;\n    for ($k = 2; $k <= $limit; $k++) {\n        $result *= $k;\n    }\n\n    return finite($result);\n}\n\nfunction power(float $base, float $exponent): float\n{\n    if (!is_finite($base) || !is_finite($exponent)) {\n        fail('overflow');\n    }\n    if ($exponent == 0.0) {\n        // Includes 0^0 = 1 per spec.\n        return 1.0;\n    }\n    if ($base == 0.0 && $exponent < 0.0) {\n        fail('domain');\n    }\n    if ($base < 0.0 && !isInteger($exponent)) {\n        fail('domain');\n    }\n\n    try {\n        $result = $base ** $exponent;\n    } catch (\\Throwable) {\n        fail('domain');\n    }\n\n    if (is_nan($result)) {\n        fail('domain');\n    }\n\n    return finite((float) $result);\n}\n\nfunction cbrt(float $x): float\n{\n    if ($x == 0.0) {\n        return 0.0;\n    }\n    $negative = $x < 0.0;\n    $magnitude = $negative ? -$x : $x;\n    $y = $magnitude ** (1.0 / 3.0);\n    // One Newton refinement step for full double precision.\n    $y = (2.0 * $y + $magnitude / ($y * $y)) / 3.0;\n\n    return finite($negative ? -$y : $y);\n}\n\n// ---------------------------------------------------------------------------\n// Parser / evaluator\n// ---------------------------------------------------------------------------\n\nfinal class Parser\n{\n    private int $pos = 0;\n\n    /**\n     * @param list<Token> $tokens\n     */\n    public function __construct(\n        private readonly array $tokens,\n        private readonly float $ans,\n        private readonly bool $deg,\n    ) {\n    }\n\n    private function peek(): Token\n    {\n        return $this->tokens[$this->pos];\n    }\n\n    private function advance(): Token\n    {\n        return $this->tokens[$this->pos++];\n    }\n\n    public function parse(): float\n    {\n        if ($this->peek()->kind === 'EOF') {\n            fail('syntax');\n        }\n\n        $value = $this->parseAdd();\n\n        if ($this->peek()->kind !== 'EOF') {\n            fail('syntax');\n        }\n\n        return finite($value);\n    }\n\n    private function parseAdd(): float\n    {\n        $value = $this->parseMul();\n\n        while (true) {\n            $tok = $this->peek();\n            if ($tok->kind !== 'OP' || ($tok->value !== '+' && $tok->value !== '-')) {\n                break;\n            }\n            $op = $this->advance()->value;\n            $rhs = $this->parseMul();\n            $value = $op === '+'\n                ? finite($value + $rhs)\n                : finite($value - $rhs);\n        }\n\n        return $value;\n    }\n\n    private function parseMul(): float\n    {\n        $value = $this->parseUnary();\n\n        while (true) {\n            $tok = $this->peek();\n\n            if ($tok->kind === 'OP' && ($tok->value === '*' || $tok->value === '/')) {\n                $op = $this->advance()->value;\n                $rhs = $this->parseUnary();\n                if ($op === '*') {\n                    $value = finite($value * $rhs);\n                } else {\n                    if ($rhs == 0.0) {\n                        fail('division by zero');\n                    }\n                    $value = finite($value / $rhs);\n                }\n                continue;\n            }\n\n            if ($tok->kind === 'IDENT' && $tok->value === 'mod') {\n                $this->advance();\n                $rhs = $this->parseUnary();\n                if ($rhs == 0.0) {\n                    fail('division by zero');\n                }\n                $value = finite(fmod($value, $rhs));\n                continue;\n            }\n\n            if ($tok->kind === 'LPAREN' || ($tok->kind === 'IDENT' && $tok->value !== 'mod')) {\n                // Implicit multiplication.\n                $rhs = $this->parseUnary();\n                $value = finite($value * $rhs);\n                continue;\n            }\n\n            break;\n        }\n\n        return $value;\n    }\n\n    private function parseUnary(): float\n    {\n        $tok = $this->peek();\n        if ($tok->kind === 'OP' && ($tok->value === '+' || $tok->value === '-')) {\n            $this->advance();\n            $value = $this->parseUnary();\n\n            return $tok->value === '-' ? finite(-$value) : $value;\n        }\n\n        return $this->parsePower();\n    }\n\n    private function parsePower(): float\n    {\n        $base = $this->parsePostfix();\n        $tok = $this->peek();\n        if ($tok->kind === 'OP' && $tok->value === '^') {\n            $this->advance();\n            $exponent = $this->parseUnary();\n\n            return power($base, $exponent);\n        }\n\n        return $base;\n    }\n\n    private function parsePostfix(): float\n    {\n        $value = $this->parsePrimary();\n\n        while (true) {\n            $tok = $this->peek();\n            if ($tok->kind === 'BANG') {\n                $this->advance();\n                $value = factorial($value);\n            } elseif ($tok->kind === 'PERCENT') {\n                $this->advance();\n                $value = finite($value / 100.0);\n            } else {\n                break;\n            }\n        }\n\n        return $value;\n    }\n\n    private function parsePrimary(): float\n    {\n        $tok = $this->peek();\n\n        if ($tok->kind === 'NUMBER') {\n            $this->advance();\n            $value = (float) $tok->value;\n            if (!is_finite($value)) {\n                fail('overflow');\n            }\n\n            return $value;\n        }\n\n        if ($tok->kind === 'LPAREN') {\n            $this->advance();\n            $value = $this->parseAdd();\n            if ($this->peek()->kind !== 'RPAREN') {\n                fail('syntax');\n            }\n            $this->advance();\n\n            return $value;\n        }\n\n        if ($tok->kind === 'IDENT') {\n            $name = $tok->value;\n\n            if ($name === 'ans') {\n                $this->advance();\n\n                return finite($this->ans);\n            }\n\n            if (array_key_exists($name, CONSTANTS)) {\n                $this->advance();\n\n                return CONSTANTS[$name];\n            }\n\n            if (isset(FUNCTIONS[$name])) {\n                $this->advance();\n                if ($this->peek()->kind !== 'LPAREN') {\n                    fail('syntax');\n                }\n                $this->advance();\n                $arg = $this->parseAdd();\n                if ($this->peek()->kind !== 'RPAREN') {\n                    fail('syntax');\n                }\n                $this->advance();\n\n                return $this->call($name, $arg);\n            }\n\n            fail('syntax');\n        }\n\n        fail('syntax');\n    }\n\n    private function call(string $name, float $x): float\n    {\n        switch ($name) {\n            case 'sqrt':\n                if ($x < 0.0) {\n                    fail('domain');\n                }\n\n                return finite(sqrt($x));\n\n            case 'cbrt':\n                return cbrt($x);\n\n            case 'abs':\n                return finite(abs($x));\n\n            case 'ln':\n                if ($x <= 0.0) {\n                    fail('domain');\n                }\n\n                return finite(log($x));\n\n            case 'log':\n                if ($x <= 0.0) {\n                    fail('domain');\n                }\n\n                return finite(log10($x));\n\n            case 'log2':\n                if ($x <= 0.0) {\n                    fail('domain');\n                }\n\n                return finite(log($x) / M_LN2);\n\n            case 'exp':\n                return finite(exp($x));\n\n            case 'sin':\n            case 'cos':\n            case 'tan':\n                $rad = $this->deg ? deg2rad($x) : $x;\n\n                return finite(match ($name) {\n                    'sin' => sin($rad),\n                    'cos' => cos($rad),\n                    default => tan($rad),\n                });\n\n            case 'asin':\n            case 'acos':\n                if ($x < -1.0 || $x > 1.0) {\n                    fail('domain');\n                }\n                $result = $name === 'asin' ? asin($x) : acos($x);\n\n                return finite($this->deg ? rad2deg($result) : $result);\n\n            case 'atan':\n                $result = atan($x);\n\n                return finite($this->deg ? rad2deg($result) : $result);\n\n            case 'sinh':\n                return finite(sinh($x));\n\n            case 'cosh':\n                return finite(cosh($x));\n\n            case 'tanh':\n                return finite(tanh($x));\n\n            case 'asinh':\n                return finite(asinh($x));\n\n            case 'acosh':\n                if ($x < 1.0) {\n                    fail('domain');\n                }\n\n                return finite(acosh($x));\n\n            case 'atanh':\n                if ($x <= -1.0 || $x >= 1.0) {\n                    fail('domain');\n                }\n\n                return finite(atanh($x));\n\n            case 'floor':\n                return finite(floor($x));\n\n            case 'ceil':\n                return finite(ceil($x));\n\n            case 'round':\n                return finite(round($x, 0, PHP_ROUND_HALF_UP));\n        }\n\n        fail('syntax');\n    }\n}\n\nfunction evaluate(string $expr, float $ans = 0.0, bool $deg = false): float\n{\n    $tokens = tokenize($expr);\n    $parser = new Parser($tokens, $ans, $deg);\n\n    return $parser->parse();\n}\n\nfunction formatNumber(float $value): string\n{\n    if ($value == 0.0) {\n        return '0';\n    }\n\n    return sprintf('%.17g', $value);\n}\n\n// ---------------------------------------------------------------------------\n// CLI\n// ---------------------------------------------------------------------------\n\nfunction parseFloatStrict(string $text): ?float\n{\n    $trimmed = trim($text);\n    if ($trimmed === '' || !is_numeric($trimmed)) {\n        return null;\n    }\n\n    return (float) $trimmed;\n}\n\nfunction runStdin(bool $deg, float $ans): int\n{\n    while (($raw = fgets(STDIN)) !== false) {\n        $line = trim($raw);\n        if ($line === '') {\n            break;\n        }\n\n        if ($line[0] === '#') {\n            $parts = preg_split('/\\s+/', $line);\n            $directive = strtolower($parts[0] ?? '');\n            if ($directive === '#deg') {\n                $deg = true;\n            } elseif ($directive === '#rad') {\n                $deg = false;\n            } elseif ($directive === '#ans' && isset($parts[1])) {\n                $parsed = parseFloatStrict($parts[1]);\n                if ($parsed !== null) {\n                    $ans = $parsed;\n                }\n            }\n            continue;\n        }\n\n        try {\n            $result = evaluate($line, $ans, $deg);\n            fwrite(STDOUT, formatNumber($result) . \"\\n\");\n            $ans = $result;\n        } catch (CalcError $exc) {\n            fwrite(STDOUT, 'Error: ' . $exc->kind . \"\\n\");\n        }\n        fflush(STDOUT);\n    }\n\n    return 0;\n}\n\n/**\n * @param list<string> $argv\n */\nfunction main(array $argv): int\n{\n    $deg = false;\n    $ans = 0.0;\n    $positional = [];\n    $count = count($argv);\n\n    for ($i = 0; $i < $count; $i++) {\n        $arg = $argv[$i];\n\n        if ($arg === '--deg') {\n            $deg = true;\n        } elseif ($arg === '--rad') {\n            $deg = false;\n        } elseif ($arg === '--ans') {\n            if ($i + 1 >= $count) {\n                fwrite(STDERR, \"Error: syntax\\n\");\n\n                return 1;\n            }\n            $i++;\n            $parsed = parseFloatStrict($argv[$i]);\n            if ($parsed === null) {\n                fwrite(STDERR, \"Error: syntax\\n\");\n\n                return 1;\n            }\n            $ans = $parsed;\n        } elseif ($arg === '--help' || $arg === '-h') {\n            fwrite(STDOUT, \"Usage: calc.php [--deg] [--rad] [--ans N] <expr>\\n\");\n\n            return 0;\n        } else {\n            $positional[] = $arg;\n        }\n    }\n\n    if ($positional === []) {\n        return runStdin($deg, $ans);\n    }\n\n    $expr = implode(' ', $positional);\n\n    try {\n        $result = evaluate($expr, $ans, $deg);\n    } catch (CalcError $exc) {\n        fwrite(STDERR, 'Error: ' . $exc->kind . \"\\n\");\n\n        return 1;\n    }\n\n    fwrite(STDOUT, formatNumber($result) . \"\\n\");\n\n    return 0;\n}\n\nexit(main(array_slice($argv, 1)));\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "php",
      "tio": "php",
      "local": "php"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "php calc.php",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "PowerShell",
    "slug": "powershell",
    "status": "done",
    "source": "calc.ps1",
    "sourceText": "# Polycalc engineering calculator - Windows PowerShell 5.1 implementation.\n# Tokenizer + recursive-descent parser/evaluator.\n\n$script:Tokens = $null\n$script:Pos = 0\n$script:Ans = 0.0\n$script:Deg = $false\n\n$script:FunctionNames = @(\n    'sqrt', 'cbrt', 'abs', 'ln', 'log', 'log2', 'exp',\n    'sin', 'cos', 'tan', 'asin', 'acos', 'atan',\n    'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',\n    'floor', 'ceil', 'round'\n)\n\n$script:Invariant = [System.Globalization.CultureInfo]::InvariantCulture\n$script:FloatStyle = [System.Globalization.NumberStyles]::Float\n\nfunction Fail([string]$kind) {\n    throw (\"CALCERR:\" + $kind)\n}\n\nfunction Get-ErrorKind($record) {\n    $msg = \"\"\n    if ($null -ne $record -and $null -ne $record.Exception) {\n        $msg = [string]$record.Exception.Message\n    }\n    if ($msg.StartsWith(\"CALCERR:\")) {\n        return $msg.Substring(8)\n    }\n    return \"syntax\"\n}\n\nfunction Check-Finite([double]$x) {\n    if ([double]::IsNaN($x) -or [double]::IsInfinity($x)) {\n        Fail \"overflow\"\n    }\n    return $x\n}\n\n# ---------------------------------------------------------------------------\n# Tokenizer\n# ---------------------------------------------------------------------------\n\nfunction Get-Tokens([string]$src) {\n    $tokens = New-Object System.Collections.ArrayList\n    $i = 0\n    $n = $src.Length\n\n    while ($i -lt $n) {\n        $ch = $src[$i]\n        $code = [int]$ch\n\n        # Whitespace: space, tab, CR, LF, form feed, vertical tab\n        if ($code -eq 32 -or $code -eq 9 -or $code -eq 13 -or $code -eq 10 -or $code -eq 12 -or $code -eq 11) {\n            $i = $i + 1\n            continue\n        }\n\n        # Number: digits with optional fraction and optional exponent.\n        $nextIsDigit = $false\n        if (($i + 1) -lt $n) {\n            $nc = [int]$src[$i + 1]\n            if ($nc -ge 48 -and $nc -le 57) { $nextIsDigit = $true }\n        }\n        if (($code -ge 48 -and $code -le 57) -or ($code -eq 46 -and $nextIsDigit)) {\n            $start = $i\n            while ($i -lt $n) {\n                $c = [int]$src[$i]\n                if ($c -ge 48 -and $c -le 57) { $i = $i + 1 } else { break }\n            }\n            if ($i -lt $n -and $src[$i] -eq '.') {\n                $i = $i + 1\n                while ($i -lt $n) {\n                    $c = [int]$src[$i]\n                    if ($c -ge 48 -and $c -le 57) { $i = $i + 1 } else { break }\n                }\n            }\n            # Exponent only when e/E is followed by optional sign and at least one digit.\n            if ($i -lt $n -and ($src[$i] -eq 'e' -or $src[$i] -eq 'E')) {\n                $j = $i + 1\n                if ($j -lt $n -and ($src[$j] -eq '+' -or $src[$j] -eq '-')) {\n                    $j = $j + 1\n                }\n                if ($j -lt $n) {\n                    $dc = [int]$src[$j]\n                    if ($dc -ge 48 -and $dc -le 57) {\n                        $i = $j + 1\n                        while ($i -lt $n) {\n                            $c = [int]$src[$i]\n                            if ($c -ge 48 -and $c -le 57) { $i = $i + 1 } else { break }\n                        }\n                    }\n                }\n            }\n            $text = $src.Substring($start, $i - $start)\n            [void]$tokens.Add(@{ Kind = 'NUMBER'; Value = $text })\n            continue\n        }\n\n        if ([char]::IsLetter($ch) -or $ch -eq '_') {\n            $start = $i\n            $i = $i + 1\n            while ($i -lt $n) {\n                $c = $src[$i]\n                if ([char]::IsLetterOrDigit($c) -or $c -eq '_') { $i = $i + 1 } else { break }\n            }\n            $text = $src.Substring($start, $i - $start)\n            [void]$tokens.Add(@{ Kind = 'IDENT'; Value = $text })\n            continue\n        }\n\n        if ($ch -eq '+' -or $ch -eq '-' -or $ch -eq '*' -or $ch -eq '/' -or $ch -eq '^') {\n            [void]$tokens.Add(@{ Kind = 'OP'; Value = [string]$ch })\n            $i = $i + 1\n            continue\n        }\n        if ($ch -eq '(') {\n            [void]$tokens.Add(@{ Kind = 'LPAREN'; Value = '(' })\n            $i = $i + 1\n            continue\n        }\n        if ($ch -eq ')') {\n            [void]$tokens.Add(@{ Kind = 'RPAREN'; Value = ')' })\n            $i = $i + 1\n            continue\n        }\n        if ($ch -eq '!') {\n            [void]$tokens.Add(@{ Kind = 'BANG'; Value = '!' })\n            $i = $i + 1\n            continue\n        }\n        if ($ch -eq '%') {\n            [void]$tokens.Add(@{ Kind = 'PERCENT'; Value = '%' })\n            $i = $i + 1\n            continue\n        }\n\n        Fail \"syntax\"\n    }\n\n    [void]$tokens.Add(@{ Kind = 'EOF'; Value = '' })\n    $script:Tokens = $tokens\n}\n\n# ---------------------------------------------------------------------------\n# Evaluation helpers\n# ---------------------------------------------------------------------------\n\nfunction Invoke-Factorial([double]$x) {\n    if ($x -lt 0.0 -or $x -ne [Math]::Floor($x)) {\n        Fail \"domain\"\n    }\n    if ($x -gt 170.0) {\n        Fail \"overflow\"\n    }\n    $n = [int]$x\n    $r = 1.0\n    $k = 2\n    while ($k -le $n) {\n        $r = $r * $k\n        if ([double]::IsNaN($r) -or [double]::IsInfinity($r)) {\n            Fail \"overflow\"\n        }\n        $k = $k + 1\n    }\n    return $r\n}\n\nfunction Invoke-Power([double]$base, [double]$exp) {\n    if ($base -eq 0.0 -and $exp -lt 0.0) {\n        Fail \"domain\"\n    }\n    if ($base -lt 0.0) {\n        if ($exp -ne [Math]::Floor($exp)) {\n            Fail \"domain\"\n        }\n    }\n    $r = [Math]::Pow($base, $exp)\n    if ([double]::IsNaN($r)) {\n        Fail \"domain\"\n    }\n    $v = Check-Finite $r\n    return $v\n}\n\nfunction Invoke-Function([string]$name, [double]$x) {\n    $pi = [Math]::PI\n\n    if ($name -eq 'sqrt') {\n        if ($x -lt 0.0) { Fail \"domain\" }\n        $r = [Math]::Sqrt($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'cbrt') {\n        if ($x -eq 0.0) { return 0.0 }\n        $ax = [Math]::Abs($x)\n        $r = [Math]::Pow($ax, 1.0 / 3.0)\n        if ($x -lt 0.0) { $r = -$r }\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'abs') {\n        $r = [Math]::Abs($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'ln') {\n        if ($x -le 0.0) { Fail \"domain\" }\n        $r = [Math]::Log($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'log') {\n        if ($x -le 0.0) { Fail \"domain\" }\n        $r = [Math]::Log10($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'log2') {\n        if ($x -le 0.0) { Fail \"domain\" }\n        $r = [Math]::Log($x, 2.0)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'exp') {\n        $r = [Math]::Exp($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'sin' -or $name -eq 'cos' -or $name -eq 'tan') {\n        $rad = $x\n        if ($script:Deg) { $rad = $x * $pi / 180.0 }\n        if ($name -eq 'sin') { $r = [Math]::Sin($rad) }\n        elseif ($name -eq 'cos') { $r = [Math]::Cos($rad) }\n        else { $r = [Math]::Tan($rad) }\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'asin' -or $name -eq 'acos' -or $name -eq 'atan') {\n        if ($name -ne 'atan') {\n            if ($x -lt -1.0 -or $x -gt 1.0) { Fail \"domain\" }\n        }\n        if ($name -eq 'asin') { $r = [Math]::Asin($x) }\n        elseif ($name -eq 'acos') { $r = [Math]::Acos($x) }\n        else { $r = [Math]::Atan($x) }\n        if ($script:Deg) { $r = $r * 180.0 / $pi }\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'sinh') {\n        $r = [Math]::Sinh($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'cosh') {\n        $r = [Math]::Cosh($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'tanh') {\n        $r = [Math]::Tanh($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'asinh') {\n        if ($x -eq 0.0) { return 0.0 }\n        $ax = [Math]::Abs($x)\n        if ($ax -gt 1e150) {\n            $r = [Math]::Log(2.0 * $ax)\n        } else {\n            $r = [Math]::Log($ax + [Math]::Sqrt($ax * $ax + 1.0))\n        }\n        if ($x -lt 0.0) { $r = -$r }\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'acosh') {\n        if ($x -lt 1.0) { Fail \"domain\" }\n        if ($x -gt 1e150) {\n            $r = [Math]::Log(2.0 * $x)\n        } else {\n            $r = [Math]::Log($x + [Math]::Sqrt($x * $x - 1.0))\n        }\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'atanh') {\n        if ($x -le -1.0 -or $x -ge 1.0) { Fail \"domain\" }\n        $r = 0.5 * [Math]::Log((1.0 + $x) / (1.0 - $x))\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'floor') {\n        $r = [Math]::Floor($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'ceil') {\n        $r = [Math]::Ceiling($x)\n        $v = Check-Finite $r\n        return $v\n    }\n    if ($name -eq 'round') {\n        if ($x -ge 0.0) {\n            $r = [Math]::Floor($x + 0.5)\n        } else {\n            $r = [Math]::Ceiling($x - 0.5)\n        }\n        $v = Check-Finite $r\n        return $v\n    }\n\n    Fail \"syntax\"\n}\n\n# ---------------------------------------------------------------------------\n# Parser\n# ---------------------------------------------------------------------------\n\nfunction Parse-Add {\n    $value = Parse-Mul\n    while ($true) {\n        $tok = $script:Tokens[$script:Pos]\n        if ($tok.Kind -eq 'OP' -and ($tok.Value -eq '+' -or $tok.Value -eq '-')) {\n            $op = $tok.Value\n            $script:Pos = $script:Pos + 1\n            $rhs = Parse-Mul\n            if ($op -eq '+') {\n                $value = Check-Finite ($value + $rhs)\n            } else {\n                $value = Check-Finite ($value - $rhs)\n            }\n        } else {\n            break\n        }\n    }\n    return $value\n}\n\nfunction Parse-Mul {\n    $value = Parse-Unary\n    while ($true) {\n        $tok = $script:Tokens[$script:Pos]\n        if ($tok.Kind -eq 'OP' -and ($tok.Value -eq '*' -or $tok.Value -eq '/')) {\n            $op = $tok.Value\n            $script:Pos = $script:Pos + 1\n            $rhs = Parse-Unary\n            if ($op -eq '*') {\n                $value = Check-Finite ($value * $rhs)\n            } else {\n                if ($rhs -eq 0.0) { Fail \"division by zero\" }\n                $value = Check-Finite ($value / $rhs)\n            }\n        } elseif ($tok.Kind -eq 'IDENT' -and $tok.Value -eq 'mod') {\n            $script:Pos = $script:Pos + 1\n            $rhs = Parse-Unary\n            if ($rhs -eq 0.0) { Fail \"division by zero\" }\n            $r = $value % $rhs\n            if ([double]::IsNaN($r)) { Fail \"domain\" }\n            $value = Check-Finite $r\n        } elseif ($tok.Kind -eq 'LPAREN' -or ($tok.Kind -eq 'IDENT' -and $tok.Value -ne 'mod')) {\n            # Implicit multiplication\n            $rhs = Parse-Unary\n            $value = Check-Finite ($value * $rhs)\n        } else {\n            break\n        }\n    }\n    return $value\n}\n\nfunction Parse-Unary {\n    $tok = $script:Tokens[$script:Pos]\n    if ($tok.Kind -eq 'OP' -and ($tok.Value -eq '+' -or $tok.Value -eq '-')) {\n        $op = $tok.Value\n        $script:Pos = $script:Pos + 1\n        $value = Parse-Unary\n        if ($op -eq '-') {\n            $v = Check-Finite (-$value)\n            return $v\n        }\n        return $value\n    }\n    return Parse-Power\n}\n\nfunction Parse-Power {\n    $base = Parse-Postfix\n    $tok = $script:Tokens[$script:Pos]\n    if ($tok.Kind -eq 'OP' -and $tok.Value -eq '^') {\n        $script:Pos = $script:Pos + 1\n        $exp = Parse-Unary\n        $v = Invoke-Power $base $exp\n        return $v\n    }\n    return $base\n}\n\nfunction Parse-Postfix {\n    $value = Parse-Primary\n    while ($true) {\n        $tok = $script:Tokens[$script:Pos]\n        if ($tok.Kind -eq 'BANG') {\n            $script:Pos = $script:Pos + 1\n            $value = Invoke-Factorial $value\n        } elseif ($tok.Kind -eq 'PERCENT') {\n            $script:Pos = $script:Pos + 1\n            $value = Check-Finite ($value / 100.0)\n        } else {\n            break\n        }\n    }\n    return $value\n}\n\nfunction Parse-Primary {\n    $tok = $script:Tokens[$script:Pos]\n\n    if ($tok.Kind -eq 'NUMBER') {\n        $script:Pos = $script:Pos + 1\n        $parsed = 0.0\n        try {\n            $parsed = [double]::Parse($tok.Value, $script:FloatStyle, $script:Invariant)\n        } catch [System.OverflowException] {\n            Fail \"overflow\"\n        } catch {\n            Fail \"syntax\"\n        }\n        $v = Check-Finite $parsed\n        return $v\n    }\n\n    if ($tok.Kind -eq 'LPAREN') {\n        $script:Pos = $script:Pos + 1\n        $value = Parse-Add\n        $close = $script:Tokens[$script:Pos]\n        if ($close.Kind -ne 'RPAREN') { Fail \"syntax\" }\n        $script:Pos = $script:Pos + 1\n        return $value\n    }\n\n    if ($tok.Kind -eq 'IDENT') {\n        $name = $tok.Value\n        if ($name -ceq 'ans') {\n            $script:Pos = $script:Pos + 1\n            $v = Check-Finite ([double]$script:Ans)\n            return $v\n        }\n        if ($name -ceq 'pi') {\n            $script:Pos = $script:Pos + 1\n            return [Math]::PI\n        }\n        if ($name -ceq 'e') {\n            $script:Pos = $script:Pos + 1\n            return [Math]::E\n        }\n        if ($name -ceq 'tau') {\n            $script:Pos = $script:Pos + 1\n            return (2.0 * [Math]::PI)\n        }\n        if ($name -ceq 'phi') {\n            $script:Pos = $script:Pos + 1\n            return ((1.0 + [Math]::Sqrt(5.0)) / 2.0)\n        }\n        if ($script:FunctionNames -ccontains $name) {\n            $script:Pos = $script:Pos + 1\n            $open = $script:Tokens[$script:Pos]\n            if ($open.Kind -ne 'LPAREN') { Fail \"syntax\" }\n            $script:Pos = $script:Pos + 1\n            $arg = Parse-Add\n            $close = $script:Tokens[$script:Pos]\n            if ($close.Kind -ne 'RPAREN') { Fail \"syntax\" }\n            $script:Pos = $script:Pos + 1\n            $v = Invoke-Function $name $arg\n            return $v\n        }\n        Fail \"syntax\"\n    }\n\n    Fail \"syntax\"\n}\n\nfunction Invoke-Evaluate([string]$expr, [double]$ans, [bool]$deg) {\n    $script:Ans = $ans\n    $script:Deg = $deg\n    Get-Tokens $expr\n    $script:Pos = 0\n    $first = $script:Tokens[0]\n    if ($first.Kind -eq 'EOF') { Fail \"syntax\" }\n    $value = Parse-Add\n    $last = $script:Tokens[$script:Pos]\n    if ($last.Kind -ne 'EOF') { Fail \"syntax\" }\n    $v = Check-Finite $value\n    return $v\n}\n\n# ---------------------------------------------------------------------------\n# Formatting / CLI\n# ---------------------------------------------------------------------------\n\nfunction Format-Number([double]$value) {\n    if ($value -eq 0.0) { return \"0\" }\n    return $value.ToString(\"G17\", $script:Invariant)\n}\n\nfunction Convert-AnsValue([string]$text) {\n    $val = 0.0\n    try {\n        $val = [double]::Parse($text, $script:FloatStyle, $script:Invariant)\n    } catch {\n        Fail \"syntax\"\n    }\n    if ([double]::IsNaN($val) -or [double]::IsInfinity($val)) {\n        Fail \"overflow\"\n    }\n    return $val\n}\n\nfunction Invoke-StdinMode([bool]$deg, [double]$ans) {\n    while ($true) {\n        $line = [Console]::In.ReadLine()\n        if ($null -eq $line) { break }\n        $line = $line.Trim()\n        if ($line -eq '') { break }\n\n        if ($line.StartsWith('#')) {\n            $body = $line.Substring(1).Trim()\n            $parts = @($body -split '\\s+')\n            $directive = $parts[0].ToLowerInvariant()\n            if ($directive -eq 'deg') {\n                $deg = $true\n            } elseif ($directive -eq 'rad') {\n                $deg = $false\n            } elseif ($directive -eq 'ans' -and $parts.Length -ge 2) {\n                try {\n                    $ans = Convert-AnsValue $parts[1]\n                } catch {\n                    # Ignore invalid #ans directives.\n                }\n            }\n            continue\n        }\n\n        try {\n            $result = Invoke-Evaluate $line $ans $deg\n            $ans = $result\n            [Console]::Out.WriteLine((Format-Number $result))\n        } catch {\n            $kind = Get-ErrorKind $_\n            [Console]::Out.WriteLine((\"Error: \" + $kind))\n        }\n        [Console]::Out.Flush()\n    }\n    return 0\n}\n\n# ---------------------------------------------------------------------------\n# Entry point\n# ---------------------------------------------------------------------------\n\n$deg = $false\n$ans = 0.0\n$positional = New-Object System.Collections.ArrayList\n$showHelp = $false\n\n$rawArgs = @($args)\n$i = 0\nwhile ($i -lt $rawArgs.Count) {\n    $arg = [string]$rawArgs[$i]\n    if ($arg -eq '--deg') {\n        $deg = $true\n    } elseif ($arg -eq '--rad') {\n        $deg = $false\n    } elseif ($arg -eq '--ans') {\n        if (($i + 1) -ge $rawArgs.Count) {\n            [Console]::Error.WriteLine(\"Error: syntax\")\n            exit 1\n        }\n        $i = $i + 1\n        try {\n            $ans = Convert-AnsValue ([string]$rawArgs[$i])\n        } catch {\n            $kind = Get-ErrorKind $_\n            [Console]::Error.WriteLine((\"Error: \" + $kind))\n            exit 1\n        }\n    } elseif ($arg -eq '--help' -or $arg -eq '-h') {\n        $showHelp = $true\n    } else {\n        [void]$positional.Add($arg)\n    }\n    $i = $i + 1\n}\n\nif ($showHelp -and $positional.Count -eq 0) {\n    [Console]::Out.WriteLine('Usage: calc.ps1 [--deg] [--ans N] \"<expr>\"')\n    exit 0\n}\n\nif ($positional.Count -eq 0) {\n    $code = Invoke-StdinMode $deg $ans\n    exit $code\n}\n\n$expr = [string]::Join(' ', $positional.ToArray())\ntry {\n    $result = Invoke-Evaluate $expr $ans $deg\n} catch {\n    $kind = Get-ErrorKind $_\n    [Console]::Error.WriteLine((\"Error: \" + $kind))\n    exit 1\n}\n\n[Console]::Out.WriteLine((Format-Number $result))\nexit 0\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": null,
      "tio": "powershell-core",
      "local": "powershell"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "powershell -NoProfile -ExecutionPolicy Bypass -File calc.ps1",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Python",
    "slug": "python",
    "status": "done",
    "source": "calc.py",
    "sourceText": "#!/usr/bin/env python3\n\"\"\"Polycalc engineering calculator — stdlib-only Python 3 implementation.\"\"\"\nfrom __future__ import annotations\n\nimport math\nimport sys\n\nCONSTANTS = {\n    \"pi\": math.pi,\n    \"e\": math.e,\n    \"tau\": math.tau,\n    \"phi\": (1.0 + math.sqrt(5.0)) / 2.0,\n}\n\nFUNCTIONS = {\n    \"sqrt\", \"cbrt\", \"abs\", \"ln\", \"log\", \"log2\", \"exp\",\n    \"sin\", \"cos\", \"tan\", \"asin\", \"acos\", \"atan\",\n    \"sinh\", \"cosh\", \"tanh\", \"asinh\", \"acosh\", \"atanh\",\n    \"floor\", \"ceil\", \"round\",\n}\n\n\nclass CalcError(Exception):\n    def __init__(self, kind: str):\n        super().__init__(kind)\n        self.kind = kind\n\n\ndef fail(kind: str):\n    raise CalcError(kind)\n\n\ndef finite(x: float) -> float:\n    if not math.isfinite(x):\n        fail(\"overflow\")\n    return x\n\n\n# ---------------------------------------------------------------------------\n# Tokenizer\n# ---------------------------------------------------------------------------\n\nclass Token:\n    __slots__ = (\"kind\", \"value\")\n\n    def __init__(self, kind: str, value: str):\n        self.kind = kind\n        self.value = value\n\n    def __repr__(self):  # pragma: no cover - debug helper\n        return f\"Token({self.kind!r}, {self.value!r})\"\n\n\ndef is_digit(ch: str) -> bool:\n    return \"0\" <= ch <= \"9\"\n\n\ndef tokenize(src: str) -> list[Token]:\n    tokens: list[Token] = []\n    i = 0\n    n = len(src)\n    while i < n:\n        ch = src[i]\n        if ch in \" \\t\\r\\n\\f\\v\":\n            i += 1\n            continue\n        if is_digit(ch) or (ch == \".\" and i + 1 < n and is_digit(src[i + 1])):\n            start = i\n            while i < n and is_digit(src[i]):\n                i += 1\n            if i < n and src[i] == \".\":\n                i += 1\n                while i < n and is_digit(src[i]):\n                    i += 1\n            # Exponent only if e/E followed by optional sign and at least one digit\n            if i < n and src[i] in \"eE\":\n                j = i + 1\n                if j < n and src[j] in \"+-\":\n                    j += 1\n                if j < n and is_digit(src[j]):\n                    i = j + 1\n                    while i < n and is_digit(src[i]):\n                        i += 1\n            tokens.append(Token(\"NUMBER\", src[start:i]))\n            continue\n        if ch.isalpha() or ch == \"_\":\n            start = i\n            while i < n and (src[i].isalnum() or src[i] == \"_\"):\n                i += 1\n            tokens.append(Token(\"IDENT\", src[start:i]))\n            continue\n        if ch in \"+-*/^\":\n            tokens.append(Token(\"OP\", ch))\n            i += 1\n            continue\n        if ch == \"(\":\n            tokens.append(Token(\"LPAREN\", ch))\n            i += 1\n            continue\n        if ch == \")\":\n            tokens.append(Token(\"RPAREN\", ch))\n            i += 1\n            continue\n        if ch == \"!\":\n            tokens.append(Token(\"BANG\", ch))\n            i += 1\n            continue\n        if ch == \"%\":\n            tokens.append(Token(\"PERCENT\", ch))\n            i += 1\n            continue\n        fail(\"syntax\")\n    tokens.append(Token(\"EOF\", \"\"))\n    return tokens\n\n\n# ---------------------------------------------------------------------------\n# Parser / evaluator\n# ---------------------------------------------------------------------------\n\ndef factorial(x: float) -> float:\n    if not math.isfinite(x):\n        fail(\"overflow\")\n    if x < 0 or x != math.floor(x):\n        fail(\"domain\")\n    if x > 170:\n        fail(\"overflow\")\n    return finite(float(math.factorial(int(x))))\n\n\ndef power(base: float, exponent: float) -> float:\n    if base == 0.0 and exponent < 0:\n        fail(\"domain\")\n    if base < 0 and not float(exponent).is_integer():\n        fail(\"domain\")\n    try:\n        result = math.pow(base, exponent)\n    except ValueError:\n        fail(\"domain\")\n    except ZeroDivisionError:\n        fail(\"division by zero\")\n    except OverflowError:\n        fail(\"overflow\")\n    if isinstance(result, complex):\n        fail(\"domain\")\n    return finite(result)\n\n\ndef cbrt(x: float) -> float:\n    if hasattr(math, \"cbrt\"):\n        return math.cbrt(x)\n    if x < 0:\n        return -((-x) ** (1.0 / 3.0))\n    return x ** (1.0 / 3.0)\n\n\nclass Parser:\n    def __init__(self, tokens: list[Token], ans: float, deg: bool):\n        self.tokens = tokens\n        self.pos = 0\n        self.ans = ans\n        self.deg = deg\n\n    def peek(self) -> Token:\n        return self.tokens[self.pos]\n\n    def advance(self) -> Token:\n        tok = self.tokens[self.pos]\n        self.pos += 1\n        return tok\n\n    def parse(self) -> float:\n        if self.peek().kind == \"EOF\":\n            fail(\"syntax\")\n        value = self.parse_add()\n        if self.peek().kind != \"EOF\":\n            fail(\"syntax\")\n        return finite(value)\n\n    def parse_add(self) -> float:\n        value = self.parse_mul()\n        while self.peek().kind == \"OP\" and self.peek().value in \"+-\":\n            op = self.advance().value\n            rhs = self.parse_mul()\n            if op == \"+\":\n                value = finite(value + rhs)\n            else:\n                value = finite(value - rhs)\n        return value\n\n    def parse_mul(self) -> float:\n        value = self.parse_unary()\n        while True:\n            tok = self.peek()\n            if tok.kind == \"OP\" and tok.value in \"*/\":\n                op = self.advance().value\n                rhs = self.parse_unary()\n                if op == \"*\":\n                    value = finite(value * rhs)\n                else:\n                    if rhs == 0.0:\n                        fail(\"division by zero\")\n                    value = finite(value / rhs)\n            elif tok.kind == \"IDENT\" and tok.value == \"mod\":\n                self.advance()\n                rhs = self.parse_unary()\n                if rhs == 0.0:\n                    fail(\"division by zero\")\n                try:\n                    value = finite(math.fmod(value, rhs))\n                except ValueError:\n                    fail(\"domain\")\n            elif tok.kind == \"LPAREN\" or (tok.kind == \"IDENT\" and tok.value != \"mod\"):\n                # Implicit multiplication\n                rhs = self.parse_unary()\n                value = finite(value * rhs)\n            else:\n                break\n        return value\n\n    def parse_unary(self) -> float:\n        tok = self.peek()\n        if tok.kind == \"OP\" and tok.value in \"+-\":\n            self.advance()\n            value = self.parse_unary()\n            return finite(-value) if tok.value == \"-\" else value\n        return self.parse_power()\n\n    def parse_power(self) -> float:\n        base = self.parse_postfix()\n        tok = self.peek()\n        if tok.kind == \"OP\" and tok.value == \"^\":\n            self.advance()\n            exponent = self.parse_unary()\n            return power(base, exponent)\n        return base\n\n    def parse_postfix(self) -> float:\n        value = self.parse_primary()\n        while True:\n            tok = self.peek()\n            if tok.kind == \"BANG\":\n                self.advance()\n                value = factorial(value)\n            elif tok.kind == \"PERCENT\":\n                self.advance()\n                value = finite(value / 100.0)\n            else:\n                break\n        return value\n\n    def parse_primary(self) -> float:\n        tok = self.peek()\n        if tok.kind == \"NUMBER\":\n            self.advance()\n            try:\n                return finite(float(tok.value))\n            except ValueError:\n                fail(\"syntax\")\n        if tok.kind == \"LPAREN\":\n            self.advance()\n            value = self.parse_add()\n            if self.peek().kind != \"RPAREN\":\n                fail(\"syntax\")\n            self.advance()\n            return value\n        if tok.kind == \"IDENT\":\n            name = tok.value\n            if name == \"ans\":\n                self.advance()\n                return finite(self.ans)\n            if name in CONSTANTS:\n                self.advance()\n                return CONSTANTS[name]\n            if name in FUNCTIONS:\n                self.advance()\n                if self.peek().kind != \"LPAREN\":\n                    fail(\"syntax\")\n                self.advance()\n                arg = self.parse_add()\n                if self.peek().kind != \"RPAREN\":\n                    fail(\"syntax\")\n                self.advance()\n                return self.call(name, arg)\n            fail(\"syntax\")\n        fail(\"syntax\")\n\n    def call(self, name: str, x: float) -> float:\n        deg = self.deg\n        try:\n            if name == \"sqrt\":\n                if x < 0:\n                    fail(\"domain\")\n                return finite(math.sqrt(x))\n            if name == \"cbrt\":\n                return finite(cbrt(x))\n            if name == \"abs\":\n                return finite(abs(x))\n            if name == \"ln\":\n                if x <= 0:\n                    fail(\"domain\")\n                return finite(math.log(x))\n            if name == \"log\":\n                if x <= 0:\n                    fail(\"domain\")\n                return finite(math.log10(x))\n            if name == \"log2\":\n                if x <= 0:\n                    fail(\"domain\")\n                return finite(math.log2(x))\n            if name == \"exp\":\n                return finite(math.exp(x))\n            if name in (\"sin\", \"cos\", \"tan\"):\n                rad = math.radians(x) if deg else x\n                fn = getattr(math, name)\n                return finite(fn(rad))\n            if name in (\"asin\", \"acos\", \"atan\"):\n                if name in (\"asin\", \"acos\") and (x < -1 or x > 1):\n                    fail(\"domain\")\n                fn = getattr(math, name)\n                result = fn(x)\n                if deg:\n                    result = math.degrees(result)\n                return finite(result)\n            if name == \"sinh\":\n                return finite(math.sinh(x))\n            if name == \"cosh\":\n                return finite(math.cosh(x))\n            if name == \"tanh\":\n                return finite(math.tanh(x))\n            if name == \"asinh\":\n                return finite(math.asinh(x))\n            if name == \"acosh\":\n                if x < 1:\n                    fail(\"domain\")\n                return finite(math.acosh(x))\n            if name == \"atanh\":\n                if x <= -1 or x >= 1:\n                    fail(\"domain\")\n                return finite(math.atanh(x))\n            if name == \"floor\":\n                return finite(float(math.floor(x)))\n            if name == \"ceil\":\n                return finite(float(math.ceil(x)))\n            if name == \"round\":\n                if x >= 0:\n                    return finite(float(math.floor(x + 0.5)))\n                return finite(float(math.ceil(x - 0.5)))\n        except OverflowError:\n            fail(\"overflow\")\n        except ValueError:\n            fail(\"domain\")\n        except ZeroDivisionError:\n            fail(\"division by zero\")\n        fail(\"syntax\")\n\n\ndef evaluate(expr: str, ans: float = 0.0, deg: bool = False) -> float:\n    tokens = tokenize(expr)\n    parser = Parser(tokens, ans, deg)\n    return parser.parse()\n\n\ndef format_number(value: float) -> str:\n    if value == 0:\n        return \"0\"\n    if value.is_integer() and abs(value) < 1e16:\n        return str(int(value))\n    return repr(value)\n\n\n# ---------------------------------------------------------------------------\n# CLI\n# ---------------------------------------------------------------------------\n\ndef run_stdin(deg: bool, ans: float) -> int:\n    for raw in sys.stdin:\n        line = raw.strip()\n        if line == \"\":\n            break\n        if line.startswith(\"#\"):\n            parts = line.split()\n            directive = parts[0].lower()\n            if directive == \"#deg\":\n                deg = True\n            elif directive == \"#rad\":\n                deg = False\n            elif directive == \"#ans\" and len(parts) >= 2:\n                try:\n                    ans = float(parts[1])\n                except ValueError:\n                    pass\n            continue\n        try:\n            result = evaluate(line, ans, deg)\n            sys.stdout.write(format_number(result) + \"\\n\")\n            ans = result\n        except CalcError as exc:\n            sys.stdout.write(f\"Error: {exc.kind}\\n\")\n        sys.stdout.flush()\n    return 0\n\n\ndef main(argv: list[str]) -> int:\n    deg = False\n    ans = 0.0\n    positional: list[str] = []\n    i = 0\n    try:\n        while i < len(argv):\n            arg = argv[i]\n            if arg == \"--deg\":\n                deg = True\n            elif arg == \"--rad\":\n                deg = False\n            elif arg == \"--ans\":\n                if i + 1 >= len(argv):\n                    fail(\"syntax\")\n                i += 1\n                try:\n                    ans = float(argv[i])\n                except ValueError:\n                    fail(\"syntax\")\n            elif arg in (\"--help\", \"-h\"):\n                print(\"Usage: calc.py [--deg] [--ans N] <expr>\")\n                return 0\n            else:\n                positional.append(arg)\n            i += 1\n    except CalcError as exc:\n        sys.stderr.write(f\"Error: {exc.kind}\\n\")\n        return 1\n\n    if not positional:\n        return run_stdin(deg, ans)\n\n    expr = \" \".join(positional)\n    try:\n        result = evaluate(expr, ans, deg)\n    except CalcError as exc:\n        sys.stderr.write(f\"Error: {exc.kind}\\n\")\n        return 1\n    sys.stdout.write(format_number(result) + \"\\n\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    sys.exit(main(sys.argv[1:]))\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "python",
      "tio": "python3",
      "local": "python"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "py -3 calc.py",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Ruby",
    "slug": "ruby",
    "status": "done",
    "source": "calc.rb",
    "sourceText": "#!/usr/bin/env ruby\n# frozen_string_literal: true\n\n# Polycalc engineering calculator — stdlib-only Ruby implementation.\n\nmodule Polycalc\n  CONSTANTS = {\n    'pi' => Math::PI,\n    'e' => Math::E,\n    'tau' => Math::PI * 2.0,\n    'phi' => (1.0 + Math.sqrt(5.0)) / 2.0\n  }.freeze\n\n  FUNCTIONS = %w[\n    sqrt cbrt abs ln log log2 exp\n    sin cos tan asin acos atan\n    sinh cosh tanh asinh acosh atanh\n    floor ceil round\n  ].freeze\n\n  Token = Struct.new(:kind, :value)\n\n  # Raised for every user-facing calculator error.\n  class CalcError < StandardError\n    attr_reader :kind\n\n    def initialize(kind)\n      super(kind)\n      @kind = kind\n    end\n  end\n\n  module_function\n\n  def fail_calc(kind)\n    raise CalcError, kind\n  end\n\n  def finite(value)\n    fail_calc('overflow') unless value.finite?\n    value\n  end\n\n  # ---------------------------------------------------------------------------\n  # Tokenizer\n  # ---------------------------------------------------------------------------\n\n  def digit?(char)\n    char.match?(/[0-9]/)\n  end\n\n  def letter?(char)\n    char.match?(/[A-Za-z]/)\n  end\n\n  def alnum?(char)\n    char.match?(/[A-Za-z0-9]/)\n  end\n\n  def whitespace?(char)\n    char == ' ' || char == \"\\t\" || char == \"\\r\" || char == \"\\n\" ||\n      char == \"\\f\" || char == \"\\v\"\n  end\n\n  def tokenize(src)\n    tokens = []\n    i = 0\n    n = src.length\n    while i < n\n      ch = src[i]\n      if whitespace?(ch)\n        i += 1\n        next\n      end\n      if digit?(ch) || (ch == '.' && i + 1 < n && digit?(src[i + 1]))\n        start = i\n        i += 1 while i < n && digit?(src[i])\n        if i < n && src[i] == '.'\n          i += 1\n          i += 1 while i < n && digit?(src[i])\n        end\n        # An exponent starts only when e/E is followed by an optional sign and\n        # at least one digit; otherwise the number ends before e (2e = 2 * e).\n        if i < n && (src[i] == 'e' || src[i] == 'E')\n          j = i + 1\n          j += 1 if j < n && (src[j] == '+' || src[j] == '-')\n          if j < n && digit?(src[j])\n            i = j + 1\n            i += 1 while i < n && digit?(src[i])\n          end\n        end\n        tokens << Token.new(:number, src[start...i])\n        next\n      end\n      if letter?(ch) || ch == '_'\n        start = i\n        i += 1 while i < n && (alnum?(src[i]) || src[i] == '_')\n        tokens << Token.new(:ident, src[start...i])\n        next\n      end\n      case ch\n      when '+', '-', '*', '/', '^'\n        tokens << Token.new(:op, ch)\n      when '('\n        tokens << Token.new(:lparen, ch)\n      when ')'\n        tokens << Token.new(:rparen, ch)\n      when '!'\n        tokens << Token.new(:bang, ch)\n      when '%'\n        tokens << Token.new(:percent, ch)\n      else\n        fail_calc('syntax')\n      end\n      i += 1\n    end\n    tokens << Token.new(:eof, '')\n    tokens\n  end\n\n  # ---------------------------------------------------------------------------\n  # Math helpers\n  # ---------------------------------------------------------------------------\n\n  def cbrt(x)\n    return Math.cbrt(x) if Math.respond_to?(:cbrt)\n\n    x.negative? ? -((-x)**(1.0 / 3.0)) : x**(1.0 / 3.0)\n  end\n\n  def log10(x)\n    Math.respond_to?(:log10) ? Math.log10(x) : Math.log(x) / Math.log(10.0)\n  end\n\n  def log2(x)\n    Math.respond_to?(:log2) ? Math.log2(x) : Math.log(x) / Math.log(2.0)\n  end\n\n  def factorial(x)\n    fail_calc('overflow') unless x.finite?\n    fail_calc('domain') if x.negative? || x != x.floor\n    fail_calc('overflow') if x > 170.0\n\n    n = x.to_i\n    result = 1.0\n    2.upto(n) { |k| result *= k }\n    finite(result)\n  end\n\n  def power(base, exponent)\n    fail_calc('domain') if base.zero? && exponent.negative?\n    fail_calc('domain') if base.negative? && exponent != exponent.floor\n\n    result =\n      begin\n        base**exponent\n      rescue ZeroDivisionError\n        fail_calc('division by zero')\n      rescue RangeError\n        fail_calc('overflow')\n      end\n    fail_calc('domain') if result.is_a?(Complex)\n    finite(result)\n  end\n\n  def modulo(dividend, divisor)\n    dividend.remainder(divisor)\n  rescue RangeError\n    fail_calc('domain')\n  rescue ZeroDivisionError\n    fail_calc('division by zero')\n  end\n\n  def round_half_away(x)\n    if x >= 0\n      (x + 0.5).floor.to_f\n    else\n      -(((-x) + 0.5).floor.to_f)\n    end\n  end\n\n  # ---------------------------------------------------------------------------\n  # Parser / evaluator\n  # ---------------------------------------------------------------------------\n\n  class Parser\n    include Polycalc\n\n    def initialize(tokens, ans, deg)\n      @tokens = tokens\n      @pos = 0\n      @ans = ans\n      @deg = deg\n    end\n\n    def parse\n      fail_calc('syntax') if peek.kind == :eof\n      value = parse_add\n      fail_calc('syntax') unless peek.kind == :eof\n      finite(value)\n    end\n\n    private\n\n    def peek\n      @tokens[@pos]\n    end\n\n    def advance\n      tok = @tokens[@pos]\n      @pos += 1\n      tok\n    end\n\n    def parse_add\n      value = parse_mul\n      while peek.kind == :op && (peek.value == '+' || peek.value == '-')\n        op = advance.value\n        rhs = parse_mul\n        value = finite(op == '+' ? value + rhs : value - rhs)\n      end\n      value\n    end\n\n    def parse_mul\n      value = parse_unary\n      loop do\n        tok = peek\n        if tok.kind == :op && (tok.value == '*' || tok.value == '/')\n          op = advance.value\n          rhs = parse_unary\n          if op == '*'\n            value = finite(value * rhs)\n          else\n            fail_calc('division by zero') if rhs.zero?\n            value = finite(value / rhs)\n          end\n        elsif tok.kind == :ident && tok.value == 'mod'\n          advance\n          rhs = parse_unary\n          fail_calc('division by zero') if rhs.zero?\n          value = finite(modulo(value, rhs))\n        elsif tok.kind == :lparen || (tok.kind == :ident && tok.value != 'mod')\n          rhs = parse_unary\n          value = finite(value * rhs)\n        else\n          break\n        end\n      end\n      value\n    end\n\n    def parse_unary\n      tok = peek\n      if tok.kind == :op && (tok.value == '+' || tok.value == '-')\n        advance\n        value = parse_unary\n        return tok.value == '-' ? finite(-value) : value\n      end\n      parse_power\n    end\n\n    def parse_power\n      base = parse_postfix\n      tok = peek\n      if tok.kind == :op && tok.value == '^'\n        advance\n        exponent = parse_unary\n        return power(base, exponent)\n      end\n      base\n    end\n\n    def parse_postfix\n      value = parse_primary\n      loop do\n        tok = peek\n        if tok.kind == :bang\n          advance\n          value = factorial(value)\n        elsif tok.kind == :percent\n          advance\n          value = finite(value / 100.0)\n        else\n          break\n        end\n      end\n      value\n    end\n\n    def parse_primary\n      tok = peek\n      case tok.kind\n      when :number\n        advance\n        finite(tok.value.to_f)\n      when :lparen\n        advance\n        value = parse_add\n        fail_calc('syntax') unless peek.kind == :rparen\n        advance\n        value\n      when :ident\n        parse_ident(tok)\n      else\n        fail_calc('syntax')\n      end\n    end\n\n    def parse_ident(tok)\n      name = tok.value\n      if name == 'ans'\n        advance\n        return finite(@ans)\n      end\n      if CONSTANTS.key?(name)\n        advance\n        return CONSTANTS[name]\n      end\n      fail_calc('syntax') unless FUNCTIONS.include?(name)\n\n      advance\n      fail_calc('syntax') unless peek.kind == :lparen\n      advance\n      arg = parse_add\n      fail_calc('syntax') unless peek.kind == :rparen\n      advance\n      call_function(name, arg)\n    end\n\n    def call_function(name, x)\n      deg = @deg\n      result =\n        case name\n        when 'sqrt'\n          fail_calc('domain') if x.negative?\n          Math.sqrt(x)\n        when 'cbrt' then cbrt(x)\n        when 'abs' then x.abs\n        when 'ln'\n          fail_calc('domain') if x <= 0\n          Math.log(x)\n        when 'log'\n          fail_calc('domain') if x <= 0\n          log10(x)\n        when 'log2'\n          fail_calc('domain') if x <= 0\n          log2(x)\n        when 'exp' then Math.exp(x)\n        when 'sin' then Math.sin(deg ? x * (Math::PI / 180.0) : x)\n        when 'cos' then Math.cos(deg ? x * (Math::PI / 180.0) : x)\n        when 'tan' then Math.tan(deg ? x * (Math::PI / 180.0) : x)\n        when 'asin'\n          fail_calc('domain') if x < -1.0 || x > 1.0\n          deg ? Math.asin(x) * (180.0 / Math::PI) : Math.asin(x)\n        when 'acos'\n          fail_calc('domain') if x < -1.0 || x > 1.0\n          deg ? Math.acos(x) * (180.0 / Math::PI) : Math.acos(x)\n        when 'atan'\n          deg ? Math.atan(x) * (180.0 / Math::PI) : Math.atan(x)\n        when 'sinh' then Math.sinh(x)\n        when 'cosh' then Math.cosh(x)\n        when 'tanh' then Math.tanh(x)\n        when 'asinh' then Math.asinh(x)\n        when 'acosh'\n          fail_calc('domain') if x < 1.0\n          Math.acosh(x)\n        when 'atanh'\n          fail_calc('domain') if x <= -1.0 || x >= 1.0\n          Math.atanh(x)\n        when 'floor' then x.floor.to_f\n        when 'ceil' then x.ceil.to_f\n        when 'round' then round_half_away(x)\n        end\n      finite(result)\n    rescue Math::DomainError\n      fail_calc('domain')\n    rescue RangeError\n      fail_calc('overflow')\n    rescue ZeroDivisionError\n      fail_calc('division by zero')\n    end\n  end\n\n  # ---------------------------------------------------------------------------\n  # Evaluation and formatting\n  # ---------------------------------------------------------------------------\n\n  def evaluate(expr, ans: 0.0, deg: false)\n    tokens = tokenize(expr)\n    Parser.new(tokens, ans, deg).parse\n  end\n\n  def format_number(value)\n    return '0' if value.zero?\n    return value.to_i.to_s if value.abs < 1e16 && value == value.floor\n\n    value.to_s\n  end\n\n  # ---------------------------------------------------------------------------\n  # CLI\n  # ---------------------------------------------------------------------------\n\n  def run_stdin(deg, ans)\n    $stdin.each_line do |raw|\n      line = raw.strip\n      break if line.empty?\n\n      if line.start_with?('#')\n        parts = line.split\n        case parts[0].downcase\n        when '#deg' then deg = true\n        when '#rad' then deg = false\n        when '#ans'\n          if parts.length >= 2\n            begin\n              ans = Float(parts[1])\n            rescue ArgumentError\n              # Ignore a malformed #ans payload.\n            end\n          end\n        end\n        next\n      end\n\n      begin\n        result = evaluate(line, ans: ans, deg: deg)\n        $stdout.puts format_number(result)\n        ans = result\n      rescue CalcError => e\n        $stdout.puts \"Error: #{e.kind}\"\n      end\n      $stdout.flush\n    end\n    0\n  end\n\n  def main(argv)\n    deg = false\n    ans = 0.0\n    positional = []\n    i = 0\n    begin\n      while i < argv.length\n        arg = argv[i]\n        case arg\n        when '--deg'\n          deg = true\n        when '--rad'\n          deg = false\n        when '--ans'\n          fail_calc('syntax') if i + 1 >= argv.length\n          i += 1\n          begin\n            ans = Float(argv[i])\n          rescue ArgumentError\n            fail_calc('syntax')\n          end\n        when '--help', '-h'\n          puts 'Usage: calc.rb [--deg] [--ans N] <expr>'\n          return 0\n        else\n          positional << arg\n        end\n        i += 1\n      end\n    rescue CalcError => e\n      $stderr.puts \"Error: #{e.kind}\"\n      return 1\n    end\n\n    return run_stdin(deg, ans) if positional.empty?\n\n    expr = positional.join(' ')\n    begin\n      result = evaluate(expr, ans: ans, deg: deg)\n    rescue CalcError => e\n      $stderr.puts \"Error: #{e.kind}\"\n      return 1\n    end\n    $stdout.puts format_number(result)\n    0\n  end\nend\n\nif __FILE__ == $PROGRAM_NAME\n  exit Polycalc.main(ARGV)\nend\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "ruby",
      "tio": "ruby",
      "local": "ruby"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "ruby calc.rb",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "Rust",
    "slug": "rust",
    "status": "done",
    "source": "calc.rs",
    "sourceText": "// Polycalc — single-file std-only Rust implementation (no external crates).\n// Build: rustc -O calc.rs -o calc.exe   (or -o calc on Unix)\n\nuse std::env;\nuse std::f64::consts::{E, PI, TAU};\nuse std::io::{self, BufRead, Write};\nuse std::process;\n\nconst PHI: f64 = 1.618033988749895;\n\n#[derive(Debug, Clone, Copy, PartialEq, Eq)]\nenum CalcError {\n    Syntax,\n    DivisionByZero,\n    Domain,\n    Overflow,\n}\n\nimpl CalcError {\n    fn kind(self) -> &'static str {\n        match self {\n            CalcError::Syntax => \"syntax\",\n            CalcError::DivisionByZero => \"division by zero\",\n            CalcError::Domain => \"domain\",\n            CalcError::Overflow => \"overflow\",\n        }\n    }\n}\n\n#[derive(Debug, Clone, PartialEq)]\nenum Tok {\n    Num(f64),\n    Ident(String),\n    Plus,\n    Minus,\n    Star,\n    Slash,\n    Caret,\n    LParen,\n    RParen,\n    Bang,\n    Percent,\n}\n\nfn tokenize(input: &str) -> Result<Vec<Tok>, CalcError> {\n    let chars: Vec<char> = input.chars().collect();\n    let len = chars.len();\n    let mut i = 0usize;\n    let mut toks: Vec<Tok> = Vec::new();\n\n    while i < len {\n        let c = chars[i];\n        if c.is_whitespace() {\n            i += 1;\n            continue;\n        }\n        match c {\n            '+' => {\n                toks.push(Tok::Plus);\n                i += 1;\n            }\n            '-' => {\n                toks.push(Tok::Minus);\n                i += 1;\n            }\n            '*' => {\n                toks.push(Tok::Star);\n                i += 1;\n            }\n            '/' => {\n                toks.push(Tok::Slash);\n                i += 1;\n            }\n            '^' => {\n                toks.push(Tok::Caret);\n                i += 1;\n            }\n            '(' => {\n                toks.push(Tok::LParen);\n                i += 1;\n            }\n            ')' => {\n                toks.push(Tok::RParen);\n                i += 1;\n            }\n            '!' => {\n                toks.push(Tok::Bang);\n                i += 1;\n            }\n            '%' => {\n                toks.push(Tok::Percent);\n                i += 1;\n            }\n            '0'..='9' | '.' => {\n                let start = i;\n                if c == '.' {\n                    if i + 1 >= len || !chars[i + 1].is_ascii_digit() {\n                        return Err(CalcError::Syntax);\n                    }\n                    i += 1;\n                    while i < len && chars[i].is_ascii_digit() {\n                        i += 1;\n                    }\n                } else {\n                    while i < len && chars[i].is_ascii_digit() {\n                        i += 1;\n                    }\n                    if i < len && chars[i] == '.' {\n                        i += 1;\n                        while i < len && chars[i].is_ascii_digit() {\n                            i += 1;\n                        }\n                    }\n                }\n                // Exponent only if e/E followed by optional sign and at least one digit.\n                if i < len && (chars[i] == 'e' || chars[i] == 'E') {\n                    let mut j = i + 1;\n                    if j < len && (chars[j] == '+' || chars[j] == '-') {\n                        j += 1;\n                    }\n                    if j < len && chars[j].is_ascii_digit() {\n                        i = j;\n                        while i < len && chars[i].is_ascii_digit() {\n                            i += 1;\n                        }\n                    }\n                }\n                let mut s: String = chars[start..i].iter().collect();\n                if s.starts_with('.') {\n                    s.insert(0, '0');\n                }\n                s = s.replace(\".e\", \".0e\").replace(\".E\", \".0E\");\n                if s.ends_with('.') {\n                    s.push('0');\n                }\n                let n: f64 = s.parse().map_err(|_| CalcError::Syntax)?;\n                toks.push(Tok::Num(n));\n            }\n            'a'..='z' | 'A'..='Z' => {\n                let start = i;\n                while i < len && chars[i].is_ascii_alphabetic() {\n                    i += 1;\n                }\n                let mut name: String = chars[start..i].iter().collect();\n                // `log2` is the only identifier containing a digit.\n                if name == \"log\" && i < len && chars[i] == '2' {\n                    name.push('2');\n                    i += 1;\n                }\n                toks.push(Tok::Ident(name));\n            }\n            _ => return Err(CalcError::Syntax),\n        }\n    }\n    Ok(toks)\n}\n\nfn is_function(name: &str) -> bool {\n    matches!(\n        name,\n        \"sqrt\"\n            | \"cbrt\"\n            | \"abs\"\n            | \"ln\"\n            | \"log\"\n            | \"log2\"\n            | \"exp\"\n            | \"sin\"\n            | \"cos\"\n            | \"tan\"\n            | \"asin\"\n            | \"acos\"\n            | \"atan\"\n            | \"sinh\"\n            | \"cosh\"\n            | \"tanh\"\n            | \"asinh\"\n            | \"acosh\"\n            | \"atanh\"\n            | \"floor\"\n            | \"ceil\"\n            | \"round\"\n    )\n}\n\nfn finite(v: f64) -> Result<f64, CalcError> {\n    if v.is_finite() {\n        Ok(v)\n    } else {\n        Err(CalcError::Overflow)\n    }\n}\n\nfn factorial(x: f64) -> Result<f64, CalcError> {\n    if x < 0.0 || x.fract() != 0.0 {\n        return Err(CalcError::Domain);\n    }\n    if x > 170.0 {\n        return Err(CalcError::Overflow);\n    }\n    let n = x as u32;\n    let mut r = 1.0f64;\n    let mut k = 2u32;\n    while k <= n {\n        r *= k as f64;\n        if !r.is_finite() {\n            return Err(CalcError::Overflow);\n        }\n        k += 1;\n    }\n    Ok(r)\n}\n\nfn apply_pow(base: f64, exp: f64) -> Result<f64, CalcError> {\n    if base == 0.0 && exp < 0.0 {\n        return Err(CalcError::Domain);\n    }\n    if base < 0.0 && exp.fract() != 0.0 {\n        return Err(CalcError::Domain);\n    }\n    finite(base.powf(exp))\n}\n\nfn apply_function(name: &str, x: f64, deg: bool) -> Result<f64, CalcError> {\n    match name {\n        \"sqrt\" => {\n            if x < 0.0 {\n                Err(CalcError::Domain)\n            } else {\n                finite(x.sqrt())\n            }\n        }\n        \"cbrt\" => finite(x.cbrt()),\n        \"abs\" => finite(x.abs()),\n        \"ln\" => {\n            if x <= 0.0 {\n                Err(CalcError::Domain)\n            } else {\n                finite(x.ln())\n            }\n        }\n        \"log\" => {\n            if x <= 0.0 {\n                Err(CalcError::Domain)\n            } else {\n                finite(x.log10())\n            }\n        }\n        \"log2\" => {\n            if x <= 0.0 {\n                Err(CalcError::Domain)\n            } else {\n                finite(x.log2())\n            }\n        }\n        \"exp\" => finite(x.exp()),\n        \"sin\" => {\n            let r = if deg { x.to_radians().sin() } else { x.sin() };\n            finite(r)\n        }\n        \"cos\" => {\n            let r = if deg { x.to_radians().cos() } else { x.cos() };\n            finite(r)\n        }\n        \"tan\" => {\n            let r = if deg { x.to_radians().tan() } else { x.tan() };\n            finite(r)\n        }\n        \"asin\" => {\n            if x < -1.0 || x > 1.0 {\n                Err(CalcError::Domain)\n            } else {\n                let r = x.asin();\n                finite(if deg { r.to_degrees() } else { r })\n            }\n        }\n        \"acos\" => {\n            if x < -1.0 || x > 1.0 {\n                Err(CalcError::Domain)\n            } else {\n                let r = x.acos();\n                finite(if deg { r.to_degrees() } else { r })\n            }\n        }\n        \"atan\" => {\n            let r = x.atan();\n            finite(if deg { r.to_degrees() } else { r })\n        }\n        \"sinh\" => finite(x.sinh()),\n        \"cosh\" => finite(x.cosh()),\n        \"tanh\" => finite(x.tanh()),\n        \"asinh\" => finite(x.asinh()),\n        \"acosh\" => {\n            if x < 1.0 {\n                Err(CalcError::Domain)\n            } else {\n                finite(x.acosh())\n            }\n        }\n        \"atanh\" => {\n            if x <= -1.0 || x >= 1.0 {\n                Err(CalcError::Domain)\n            } else {\n                finite(x.atanh())\n            }\n        }\n        \"floor\" => finite(x.floor()),\n        \"ceil\" => finite(x.ceil()),\n        \"round\" => finite(x.round()),\n        _ => Err(CalcError::Syntax),\n    }\n}\n\nstruct Parser {\n    toks: Vec<Tok>,\n    pos: usize,\n    deg: bool,\n    ans: f64,\n}\n\nimpl Parser {\n    fn new(toks: Vec<Tok>, deg: bool, ans: f64) -> Self {\n        Parser {\n            toks,\n            pos: 0,\n            deg,\n            ans,\n        }\n    }\n\n    fn peek(&self) -> Option<&Tok> {\n        self.toks.get(self.pos)\n    }\n\n    fn prev_can_end_value(&self) -> bool {\n        if self.pos == 0 {\n            return false;\n        }\n        matches!(\n            self.toks[self.pos - 1],\n            Tok::Num(_) | Tok::RParen | Tok::Ident(_)\n        )\n    }\n\n    fn parse_expr(&mut self) -> Result<f64, CalcError> {\n        let mut val = self.parse_term()?;\n        loop {\n            match self.peek() {\n                Some(Tok::Plus) => {\n                    self.pos += 1;\n                    let rhs = self.parse_term()?;\n                    val = finite(val + rhs)?;\n                }\n                Some(Tok::Minus) => {\n                    self.pos += 1;\n                    let rhs = self.parse_term()?;\n                    val = finite(val - rhs)?;\n                }\n                _ => break,\n            }\n        }\n        Ok(val)\n    }\n\n    fn parse_term(&mut self) -> Result<f64, CalcError> {\n        let mut val = self.parse_unary()?;\n        loop {\n            match self.peek() {\n                Some(Tok::Star) => {\n                    self.pos += 1;\n                    let rhs = self.parse_unary()?;\n                    val = finite(val * rhs)?;\n                }\n                Some(Tok::Slash) => {\n                    self.pos += 1;\n                    let rhs = self.parse_unary()?;\n                    if rhs == 0.0 {\n                        return Err(CalcError::DivisionByZero);\n                    }\n                    val = finite(val / rhs)?;\n                }\n                Some(Tok::Ident(s)) if s == \"mod\" => {\n                    self.pos += 1;\n                    let rhs = self.parse_unary()?;\n                    if rhs == 0.0 {\n                        return Err(CalcError::DivisionByZero);\n                    }\n                    val = finite(val % rhs)?;\n                }\n                Some(Tok::LParen) | Some(Tok::Ident(_)) => {\n                    if !self.prev_can_end_value() {\n                        break;\n                    }\n                    // Implicit multiplication behaves like `*`.\n                    let rhs = self.parse_unary()?;\n                    val = finite(val * rhs)?;\n                }\n                _ => break,\n            }\n        }\n        Ok(val)\n    }\n\n    fn parse_unary(&mut self) -> Result<f64, CalcError> {\n        match self.peek() {\n            Some(Tok::Plus) => {\n                self.pos += 1;\n                self.parse_unary()\n            }\n            Some(Tok::Minus) => {\n                self.pos += 1;\n                let v = self.parse_unary()?;\n                finite(-v)\n            }\n            _ => self.parse_power(),\n        }\n    }\n\n    fn parse_power(&mut self) -> Result<f64, CalcError> {\n        let base = self.parse_postfix()?;\n        if let Some(Tok::Caret) = self.peek() {\n            self.pos += 1;\n            // Right-associative, and right operand may start with unary signs.\n            let exp = self.parse_unary()?;\n            apply_pow(base, exp)\n        } else {\n            Ok(base)\n        }\n    }\n\n    fn parse_postfix(&mut self) -> Result<f64, CalcError> {\n        let mut val = self.parse_primary()?;\n        loop {\n            match self.peek() {\n                Some(Tok::Bang) => {\n                    self.pos += 1;\n                    val = factorial(val)?;\n                }\n                Some(Tok::Percent) => {\n                    self.pos += 1;\n                    val = finite(val / 100.0)?;\n                }\n                _ => break,\n            }\n        }\n        Ok(val)\n    }\n\n    fn parse_primary(&mut self) -> Result<f64, CalcError> {\n        let tok = self.peek().cloned().ok_or(CalcError::Syntax)?;\n        match tok {\n            Tok::Num(n) => {\n                self.pos += 1;\n                finite(n)\n            }\n            Tok::Ident(name) => {\n                self.pos += 1;\n                match name.as_str() {\n                    \"pi\" => Ok(PI),\n                    \"e\" => Ok(E),\n                    \"tau\" => Ok(TAU),\n                    \"phi\" => Ok(PHI),\n                    \"ans\" => Ok(self.ans),\n                    _ if is_function(&name) => {\n                        match self.peek() {\n                            Some(Tok::LParen) => {\n                                self.pos += 1;\n                            }\n                            _ => return Err(CalcError::Syntax),\n                        }\n                        let arg = self.parse_expr()?;\n                        match self.peek() {\n                            Some(Tok::RParen) => {\n                                self.pos += 1;\n                            }\n                            _ => return Err(CalcError::Syntax),\n                        }\n                        apply_function(&name, arg, self.deg)\n                    }\n                    _ => Err(CalcError::Syntax),\n                }\n            }\n            Tok::LParen => {\n                self.pos += 1;\n                let v = self.parse_expr()?;\n                match self.peek() {\n                    Some(Tok::RParen) => {\n                        self.pos += 1;\n                        Ok(v)\n                    }\n                    _ => Err(CalcError::Syntax),\n                }\n            }\n            _ => Err(CalcError::Syntax),\n        }\n    }\n}\n\nfn evaluate(expr: &str, deg: bool, ans: f64) -> Result<f64, CalcError> {\n    let toks = tokenize(expr)?;\n    if toks.is_empty() {\n        return Err(CalcError::Syntax);\n    }\n    let mut parser = Parser::new(toks, deg, ans);\n    let value = parser.parse_expr()?;\n    if parser.pos != parser.toks.len() {\n        return Err(CalcError::Syntax);\n    }\n    Ok(value)\n}\n\nfn format_result(v: f64) -> String {\n    let v = if v == 0.0 { 0.0 } else { v };\n    format!(\"{}\", v)\n}\n\nfn run_stdin() -> i32 {\n    let stdin = io::stdin();\n    let stdout = io::stdout();\n    let mut out = stdout.lock();\n    let mut deg = false;\n    let mut ans = 0.0f64;\n\n    for line in stdin.lock().lines() {\n        let line = match line {\n            Ok(l) => l,\n            Err(_) => break,\n        };\n        let trimmed = line.trim();\n        if trimmed.is_empty() {\n            break;\n        }\n        if trimmed.starts_with('#') {\n            let mut parts = trimmed.split_whitespace();\n            let cmd = parts.next().unwrap_or(\"\");\n            match cmd {\n                \"#deg\" => deg = true,\n                \"#rad\" => deg = false,\n                \"#ans\" => {\n                    if let Some(v) = parts.next() {\n                        if let Ok(n) = v.parse::<f64>() {\n                            if n.is_finite() {\n                                ans = n;\n                            }\n                        }\n                    }\n                }\n                _ => {}\n            }\n            continue;\n        }\n        match evaluate(trimmed, deg, ans) {\n            Ok(v) => {\n                let _ = writeln!(out, \"{}\", format_result(v));\n                let _ = out.flush();\n                ans = v;\n            }\n            Err(e) => {\n                let _ = writeln!(out, \"Error: {}\", e.kind());\n                let _ = out.flush();\n            }\n        }\n    }\n    0\n}\n\nfn usage() {\n    println!(\"Polycalc (Rust)\");\n    println!(\"Usage: calc [--deg] [--ans <number>] \\\"<expr>\\\"\");\n    println!(\"       calc  (reads expressions from stdin; #deg, #rad, #ans <n>)\");\n}\n\nfn main() {\n    let args: Vec<String> = env::args().skip(1).collect();\n    let mut deg = false;\n    let mut ans = 0.0f64;\n    let mut expr: Option<String> = None;\n    let mut i = 0usize;\n\n    while i < args.len() {\n        let a = &args[i];\n        if a == \"--deg\" {\n            deg = true;\n        } else if a == \"--rad\" {\n            deg = false;\n        } else if a == \"--help\" || a == \"-h\" {\n            usage();\n            process::exit(0);\n        } else if a == \"--ans\" {\n            i += 1;\n            if i >= args.len() {\n                eprintln!(\"Error: {}\", CalcError::Syntax.kind());\n                process::exit(1);\n            }\n            match args[i].parse::<f64>() {\n                Ok(v) if v.is_finite() => ans = v,\n                _ => {\n                    eprintln!(\"Error: {}\", CalcError::Syntax.kind());\n                    process::exit(1);\n                }\n            }\n        } else if let Some(rest) = a.strip_prefix(\"--ans=\") {\n            match rest.parse::<f64>() {\n                Ok(v) if v.is_finite() => ans = v,\n                _ => {\n                    eprintln!(\"Error: {}\", CalcError::Syntax.kind());\n                    process::exit(1);\n                }\n            }\n        } else if expr.is_none() {\n            expr = Some(a.clone());\n        }\n        i += 1;\n    }\n\n    match expr {\n        Some(e) => match evaluate(&e, deg, ans) {\n            Ok(v) => {\n                println!(\"{}\", format_result(v));\n                process::exit(0);\n            }\n            Err(err) => {\n                eprintln!(\"Error: {}\", err.kind());\n                process::exit(1);\n            }\n        },\n        None => {\n            let code = run_stdin();\n            process::exit(code);\n        }\n    }\n}\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "rust",
      "tio": "rust",
      "local": "rust"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "C:\\Users\\LENOVO\\Documents\\Default Project\\implementations\\rust\\calc.exe",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "TypeScript",
    "slug": "typescript",
    "status": "done",
    "source": "calc.ts",
    "sourceText": "// Polycalc engineering calculator — TypeScript implementation.\n// Runs directly with Node 24+ (type stripping); no dependencies.\n\ndeclare function require(name: string): any;\ndeclare const process: any;\n\nconst fs = require(\"fs\");\n\nclass CalcError extends Error {\n  kind: string;\n  constructor(kind: string) {\n    super(kind);\n    this.kind = kind;\n  }\n}\n\ninterface Token {\n  type: string; // \"num\" | \"ident\" | \"op\" | \"eof\"\n  value: string;\n  num: number;\n}\n\nconst CONSTANTS: { [name: string]: number } = {\n  pi: Math.PI,\n  e: Math.E,\n  tau: Math.PI * 2,\n  phi: (1 + Math.sqrt(5)) / 2,\n};\n\nconst FUNCTIONS: { [name: string]: boolean } = {\n  sqrt: true,\n  cbrt: true,\n  abs: true,\n  ln: true,\n  log: true,\n  log2: true,\n  exp: true,\n  sin: true,\n  cos: true,\n  tan: true,\n  asin: true,\n  acos: true,\n  atan: true,\n  sinh: true,\n  cosh: true,\n  tanh: true,\n  asinh: true,\n  acosh: true,\n  atanh: true,\n  floor: true,\n  ceil: true,\n  round: true,\n};\n\nfunction isDigit(ch: string): boolean {\n  return ch >= \"0\" && ch <= \"9\";\n}\n\nfunction isIdentStart(ch: string): boolean {\n  return (ch >= \"a\" && ch <= \"z\") || (ch >= \"A\" && ch <= \"Z\") || ch === \"_\";\n}\n\nfunction isIdentPart(ch: string): boolean {\n  return isIdentStart(ch) || isDigit(ch);\n}\n\nfunction tokenize(input: string): Token[] {\n  const tokens: Token[] = [];\n  const s = input;\n  const n = s.length;\n  let i = 0;\n\n  while (i < n) {\n    const ch = s[i];\n\n    if (ch === \" \" || ch === \"\\t\" || ch === \"\\r\" || ch === \"\\n\") {\n      i++;\n      continue;\n    }\n\n    if (isDigit(ch) || ch === \".\") {\n      const start = i;\n      if (ch === \".\") {\n        if (i + 1 >= n || !isDigit(s[i + 1])) {\n          throw new CalcError(\"syntax\");\n        }\n        i++;\n        while (i < n && isDigit(s[i])) i++;\n      } else {\n        while (i < n && isDigit(s[i])) i++;\n        if (i < n && s[i] === \".\") {\n          i++;\n          while (i < n && isDigit(s[i])) i++;\n        }\n      }\n\n      // Exponent only when e/E is followed by optional sign and >=1 digit.\n      if (i < n && (s[i] === \"e\" || s[i] === \"E\")) {\n        let j = i + 1;\n        if (j < n && (s[j] === \"+\" || s[j] === \"-\")) j++;\n        if (j < n && isDigit(s[j])) {\n          while (j < n && isDigit(s[j])) j++;\n          i = j;\n        }\n      }\n\n      const text = s.slice(start, i);\n      const num = Number(text);\n      if (!Number.isFinite(num)) {\n        throw new CalcError(\"overflow\");\n      }\n      tokens.push({ type: \"num\", value: text, num: num });\n      continue;\n    }\n\n    if (isIdentStart(ch)) {\n      const start = i;\n      i++;\n      while (i < n && isIdentPart(s[i])) i++;\n      const name = s.slice(start, i);\n      tokens.push({ type: \"ident\", value: name, num: 0 });\n      continue;\n    }\n\n    if (\n      ch === \"+\" ||\n      ch === \"-\" ||\n      ch === \"*\" ||\n      ch === \"/\" ||\n      ch === \"^\" ||\n      ch === \"!\" ||\n      ch === \"%\" ||\n      ch === \"(\" ||\n      ch === \")\"\n    ) {\n      tokens.push({ type: \"op\", value: ch, num: 0 });\n      i++;\n      continue;\n    }\n\n    throw new CalcError(\"syntax\");\n  }\n\n  tokens.push({ type: \"eof\", value: \"\", num: 0 });\n  return tokens;\n}\n\nfunction ensureFinite(v: number): number {\n  if (!Number.isFinite(v)) {\n    throw new CalcError(\"overflow\");\n  }\n  return v;\n}\n\nfunction factorial(x: number): number {\n  if (!Number.isInteger(x) || x < 0) {\n    throw new CalcError(\"domain\");\n  }\n  if (x > 170) {\n    throw new CalcError(\"overflow\");\n  }\n  let result = 1;\n  for (let k = 2; k <= x; k++) {\n    result *= k;\n  }\n  return ensureFinite(result);\n}\n\nfunction callFunction(name: string, x: number, deg: boolean): number {\n  const toRad = (v: number): number => (v * Math.PI) / 180;\n  const fromRad = (v: number): number => (v * 180) / Math.PI;\n  let r: number;\n\n  switch (name) {\n    case \"sqrt\":\n      if (x < 0) throw new CalcError(\"domain\");\n      r = Math.sqrt(x);\n      break;\n    case \"cbrt\":\n      r = Math.cbrt(x);\n      break;\n    case \"abs\":\n      r = Math.abs(x);\n      break;\n    case \"ln\":\n      if (x <= 0) throw new CalcError(\"domain\");\n      r = Math.log(x);\n      break;\n    case \"log\":\n      if (x <= 0) throw new CalcError(\"domain\");\n      r = Math.log10(x);\n      break;\n    case \"log2\":\n      if (x <= 0) throw new CalcError(\"domain\");\n      r = Math.log2(x);\n      break;\n    case \"exp\":\n      r = Math.exp(x);\n      break;\n    case \"sin\":\n      r = Math.sin(deg ? toRad(x) : x);\n      break;\n    case \"cos\":\n      r = Math.cos(deg ? toRad(x) : x);\n      break;\n    case \"tan\":\n      r = Math.tan(deg ? toRad(x) : x);\n      break;\n    case \"asin\":\n      if (x < -1 || x > 1) throw new CalcError(\"domain\");\n      r = Math.asin(x);\n      if (deg) r = fromRad(r);\n      break;\n    case \"acos\":\n      if (x < -1 || x > 1) throw new CalcError(\"domain\");\n      r = Math.acos(x);\n      if (deg) r = fromRad(r);\n      break;\n    case \"atan\":\n      r = Math.atan(x);\n      if (deg) r = fromRad(r);\n      break;\n    case \"sinh\":\n      r = Math.sinh(x);\n      break;\n    case \"cosh\":\n      r = Math.cosh(x);\n      break;\n    case \"tanh\":\n      r = Math.tanh(x);\n      break;\n    case \"asinh\":\n      r = Math.asinh(x);\n      break;\n    case \"acosh\":\n      if (x < 1) throw new CalcError(\"domain\");\n      r = Math.acosh(x);\n      break;\n    case \"atanh\":\n      if (x <= -1 || x >= 1) throw new CalcError(\"domain\");\n      r = Math.atanh(x);\n      break;\n    case \"floor\":\n      r = Math.floor(x);\n      break;\n    case \"ceil\":\n      r = Math.ceil(x);\n      break;\n    case \"round\":\n      r = x >= 0 ? Math.floor(x + 0.5) : -Math.floor(-x + 0.5);\n      break;\n    default:\n      throw new CalcError(\"syntax\");\n  }\n\n  return ensureFinite(r);\n}\n\nclass Parser {\n  tokens: Token[];\n  pos: number;\n  deg: boolean;\n  ans: number;\n\n  constructor(tokens: Token[], deg: boolean, ans: number) {\n    this.tokens = tokens;\n    this.pos = 0;\n    this.deg = deg;\n    this.ans = ans;\n  }\n\n  peek(): Token {\n    return this.tokens[this.pos];\n  }\n\n  next(): Token {\n    const t = this.tokens[this.pos];\n    if (t.type !== \"eof\") this.pos++;\n    return t;\n  }\n\n  parse(): number {\n    if (this.peek().type === \"eof\") {\n      throw new CalcError(\"syntax\");\n    }\n    const v = this.parseAddSub();\n    if (this.peek().type !== \"eof\") {\n      throw new CalcError(\"syntax\");\n    }\n    return v;\n  }\n\n  parseAddSub(): number {\n    let left = this.parseMulDiv();\n    while (true) {\n      const t = this.peek();\n      if (t.type === \"op\" && (t.value === \"+\" || t.value === \"-\")) {\n        this.next();\n        const right = this.parseMulDiv();\n        if (t.value === \"+\") {\n          left = ensureFinite(left + right);\n        } else {\n          left = ensureFinite(left - right);\n        }\n      } else {\n        break;\n      }\n    }\n    return left;\n  }\n\n  isImplicitStart(t: Token): boolean {\n    if (t.type === \"op\" && t.value === \"(\") return true;\n    if (t.type === \"ident\" && t.value !== \"mod\") {\n      return (\n        Object.prototype.hasOwnProperty.call(CONSTANTS, t.value) ||\n        Object.prototype.hasOwnProperty.call(FUNCTIONS, t.value) ||\n        t.value === \"ans\"\n      );\n    }\n    return false;\n  }\n\n  parseMulDiv(): number {\n    let left = this.parseUnary();\n    while (true) {\n      const t = this.peek();\n      if (t.type === \"op\" && (t.value === \"*\" || t.value === \"/\")) {\n        this.next();\n        const right = this.parseUnary();\n        if (t.value === \"*\") {\n          left = ensureFinite(left * right);\n        } else {\n          if (right === 0) throw new CalcError(\"division by zero\");\n          left = ensureFinite(left / right);\n        }\n      } else if (t.type === \"ident\" && t.value === \"mod\") {\n        this.next();\n        const right = this.parseUnary();\n        if (right === 0) throw new CalcError(\"division by zero\");\n        left = ensureFinite(left % right);\n      } else if (this.isImplicitStart(t)) {\n        const right = this.parseUnary();\n        left = ensureFinite(left * right);\n      } else {\n        break;\n      }\n    }\n    return left;\n  }\n\n  parseUnary(): number {\n    const t = this.peek();\n    if (t.type === \"op\" && (t.value === \"+\" || t.value === \"-\")) {\n      this.next();\n      const v = this.parseUnary();\n      if (t.value === \"-\") {\n        return ensureFinite(-v);\n      }\n      return v;\n    }\n    return this.parsePower();\n  }\n\n  parsePower(): number {\n    const base = this.parsePostfix();\n    const t = this.peek();\n    if (t.type === \"op\" && t.value === \"^\") {\n      this.next();\n      const exponent = this.parseUnary();\n      if (base === 0 && exponent < 0) {\n        throw new CalcError(\"domain\");\n      }\n      if (base < 0 && !Number.isInteger(exponent)) {\n        throw new CalcError(\"domain\");\n      }\n      return ensureFinite(Math.pow(base, exponent));\n    }\n    return base;\n  }\n\n  parsePostfix(): number {\n    let v = this.parsePrimary();\n    while (true) {\n      const t = this.peek();\n      if (t.type === \"op\" && t.value === \"!\") {\n        this.next();\n        v = factorial(v);\n      } else if (t.type === \"op\" && t.value === \"%\") {\n        this.next();\n        v = ensureFinite(v / 100);\n      } else {\n        break;\n      }\n    }\n    return v;\n  }\n\n  parsePrimary(): number {\n    const t = this.peek();\n\n    if (t.type === \"num\") {\n      this.next();\n      return t.num;\n    }\n\n    if (t.type === \"op\" && t.value === \"(\") {\n      this.next();\n      const v = this.parseAddSub();\n      const close = this.peek();\n      if (!(close.type === \"op\" && close.value === \")\")) {\n        throw new CalcError(\"syntax\");\n      }\n      this.next();\n      return v;\n    }\n\n    if (t.type === \"ident\") {\n      const name = t.value;\n\n      if (name === \"ans\") {\n        this.next();\n        return this.ans;\n      }\n\n      if (Object.prototype.hasOwnProperty.call(CONSTANTS, name)) {\n        this.next();\n        return CONSTANTS[name];\n      }\n\n      if (Object.prototype.hasOwnProperty.call(FUNCTIONS, name)) {\n        this.next();\n        const open = this.peek();\n        if (!(open.type === \"op\" && open.value === \"(\")) {\n          throw new CalcError(\"syntax\");\n        }\n        this.next();\n        const arg = this.parseAddSub();\n        const close = this.peek();\n        if (!(close.type === \"op\" && close.value === \")\")) {\n          throw new CalcError(\"syntax\");\n        }\n        this.next();\n        return callFunction(name, arg, this.deg);\n      }\n\n      throw new CalcError(\"syntax\");\n    }\n\n    throw new CalcError(\"syntax\");\n  }\n}\n\nfunction evaluate(expr: string, deg: boolean, ans: number): number {\n  const tokens = tokenize(expr);\n  const parser = new Parser(tokens, deg, ans);\n  const result = parser.parse();\n  return ensureFinite(result);\n}\n\nfunction formatNumber(v: number): string {\n  if (v === 0) return \"0\";\n  return String(v);\n}\n\nfunction evaluateAndFormat(expr: string, deg: boolean, ans: number): number {\n  const result = evaluate(expr, deg, ans);\n  return result === 0 ? 0 : result;\n}\n\nfunction main(): void {\n  const args: string[] = process.argv.slice(2);\n  let deg = false;\n  let ans = 0;\n  let expr: string | null = null;\n  let help = false;\n  let argError = false;\n\n  for (let i = 0; i < args.length; i++) {\n    const a = args[i];\n    if (a === \"--deg\") {\n      deg = true;\n    } else if (a === \"--rad\") {\n      deg = false;\n    } else if (a === \"--ans\") {\n      i++;\n      if (i >= args.length) {\n        argError = true;\n        break;\n      }\n      const n = Number(args[i]);\n      if (!Number.isFinite(n)) {\n        argError = true;\n        break;\n      }\n      ans = n;\n    } else if (a === \"--help\" || a === \"-h\") {\n      help = true;\n    } else {\n      expr = a;\n    }\n  }\n\n  if (argError) {\n    process.stderr.write(\"Error: syntax\\n\");\n    process.exit(1);\n  }\n\n  if (help && expr === null) {\n    process.stdout.write(\n      \"Usage: node calc.ts [--deg] [--ans <number>] \\\"<expr>\\\"\\n\" +\n        \"       node calc.ts < input.txt\\n\"\n    );\n    process.exit(0);\n  }\n\n  if (expr !== null) {\n    try {\n      const value = evaluateAndFormat(expr, deg, ans);\n      process.stdout.write(formatNumber(value) + \"\\n\");\n      process.exit(0);\n    } catch (e) {\n      if (e instanceof CalcError) {\n        process.stderr.write(\"Error: \" + e.kind + \"\\n\");\n        process.exit(1);\n      }\n      throw e;\n    }\n  }\n\n  // Stdin mode.\n  let input = \"\";\n  try {\n    input = fs.readFileSync(0, \"utf8\");\n  } catch (e) {\n    input = \"\";\n  }\n  const lines: string[] = input.split(/\\r?\\n/);\n  const output: string[] = [];\n\n  for (const raw of lines) {\n    const line = raw.trim();\n    if (line === \"\") break;\n\n    if (line.charAt(0) === \"#\") {\n      const parts = line.split(/\\s+/);\n      const directive = parts[0].toLowerCase();\n      if (directive === \"#deg\") {\n        deg = true;\n      } else if (directive === \"#rad\") {\n        deg = false;\n      } else if (directive === \"#ans\" && parts.length >= 2) {\n        const n = Number(parts[1]);\n        if (Number.isFinite(n)) {\n          ans = n === 0 ? 0 : n;\n        }\n      }\n      continue;\n    }\n\n    try {\n      const value = evaluateAndFormat(line, deg, ans);\n      output.push(formatNumber(value));\n      ans = value;\n    } catch (e) {\n      if (e instanceof CalcError) {\n        output.push(\"Error: \" + e.kind);\n      } else {\n        throw e;\n      }\n    }\n  }\n\n  if (output.length > 0) {\n    process.stdout.write(output.join(\"\\n\") + \"\\n\");\n  }\n  process.exit(0);\n}\n\nmain();\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": "typescript",
      "tio": "typescript",
      "local": "typescript"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "node calc.ts",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  },
  {
    "language": "VB.NET",
    "slug": "vbnet",
    "status": "done",
    "source": "Program.vb",
    "sourceText": "Option Strict On\nOption Explicit On\nOption Infer On\n\nImports System\nImports System.Collections.Generic\nImports System.Globalization\nImports System.IO\n\nNamespace Polycalc\n\n    Public Class CalcException\n        Inherits Exception\n\n        Public ReadOnly Property Kind As String\n\n        Public Sub New(kind As String)\n            MyBase.New(kind)\n            Me.Kind = kind\n        End Sub\n    End Class\n\n    Friend Enum TokType\n        Number\n        Ident\n        Plus\n        Minus\n        Star\n        Slash\n        Caret\n        Bang\n        Percent\n        LParen\n        RParen\n        Eof\n    End Enum\n\n    Friend Structure Token\n        Public Type As TokType\n        Public Text As String\n        Public Value As Double\n\n        Public Sub New(type As TokType, text As String, Optional value As Double = 0.0)\n            Me.Type = type\n            Me.Text = text\n            Me.Value = value\n        End Sub\n    End Structure\n\n    Friend NotInheritable Class Tokenizer\n        Private Sub New()\n        End Sub\n\n        Private Shared Function IsDigit(c As Char) As Boolean\n            Return c >= \"0\"c AndAlso c <= \"9\"c\n        End Function\n\n        Private Shared Function IsLetter(c As Char) As Boolean\n            Return (c >= \"a\"c AndAlso c <= \"z\"c) OrElse (c >= \"A\"c AndAlso c <= \"Z\"c)\n        End Function\n\n        Public Shared Function Tokenize(s As String) As List(Of Token)\n            Dim tokens As New List(Of Token)()\n            Dim i As Integer = 0\n            Dim n As Integer = s.Length\n\n            While i < n\n                Dim c As Char = s(i)\n\n                If Char.IsWhiteSpace(c) Then\n                    i += 1\n                    Continue While\n                End If\n\n                If IsDigit(c) OrElse (c = \".\"c AndAlso i + 1 < n AndAlso IsDigit(s(i + 1))) Then\n                    Dim start As Integer = i\n                    While i < n AndAlso IsDigit(s(i))\n                        i += 1\n                    End While\n                    If i < n AndAlso s(i) = \".\"c Then\n                        i += 1\n                        While i < n AndAlso IsDigit(s(i))\n                            i += 1\n                        End While\n                    End If\n\n                    ' An exponent begins only when followed by an optional sign and a digit.\n                    ' Otherwise the number ends before e/E, which is then the constant e.\n                    If i < n AndAlso (s(i) = \"e\"c OrElse s(i) = \"E\"c) Then\n                        Dim j As Integer = i + 1\n                        If j < n AndAlso (s(j) = \"+\"c OrElse s(j) = \"-\"c) Then\n                            j += 1\n                        End If\n                        If j < n AndAlso IsDigit(s(j)) Then\n                            i = j\n                            While i < n AndAlso IsDigit(s(i))\n                                i += 1\n                            End While\n                        End If\n                    End If\n\n                    Dim text As String = s.Substring(start, i - start)\n                    Dim value As Double\n                    If Not Double.TryParse(text, NumberStyles.Float, CultureInfo.InvariantCulture, value) Then\n                        Throw New CalcException(\"syntax\")\n                    End If\n                    tokens.Add(New Token(TokType.Number, text, value))\n                    Continue While\n                End If\n\n                If IsLetter(c) Then\n                    Dim start As Integer = i\n                    i += 1\n                    While i < n AndAlso (IsLetter(s(i)) OrElse IsDigit(s(i)))\n                        i += 1\n                    End While\n                    tokens.Add(New Token(TokType.Ident, s.Substring(start, i - start)))\n                    Continue While\n                End If\n\n                Select Case c\n                    Case \"+\"c\n                        tokens.Add(New Token(TokType.Plus, \"+\"))\n                    Case \"-\"c\n                        tokens.Add(New Token(TokType.Minus, \"-\"))\n                    Case \"*\"c\n                        tokens.Add(New Token(TokType.Star, \"*\"))\n                    Case \"/\"c\n                        tokens.Add(New Token(TokType.Slash, \"/\"))\n                    Case \"^\"c\n                        tokens.Add(New Token(TokType.Caret, \"^\"))\n                    Case \"!\"c\n                        tokens.Add(New Token(TokType.Bang, \"!\"))\n                    Case \"%\"c\n                        tokens.Add(New Token(TokType.Percent, \"%\"))\n                    Case \"(\"c\n                        tokens.Add(New Token(TokType.LParen, \"(\"))\n                    Case \")\"c\n                        tokens.Add(New Token(TokType.RParen, \")\"))\n                    Case Else\n                        Throw New CalcException(\"syntax\")\n                End Select\n                i += 1\n            End While\n\n            tokens.Add(New Token(TokType.Eof, \"\"))\n            Return tokens\n        End Function\n    End Class\n\n    Friend NotInheritable Class EvalContext\n        Public Property Deg As Boolean\n        Public Property Ans As Double\n    End Class\n\n    Friend MustInherit Class Node\n        Public MustOverride Function Eval(ctx As EvalContext) As Double\n    End Class\n\n    Friend NotInheritable Class NumberNode\n        Inherits Node\n\n        Private ReadOnly _value As Double\n\n        Public Sub New(value As Double)\n            _value = value\n        End Sub\n\n        Public Overrides Function Eval(ctx As EvalContext) As Double\n            Return CalcMath.Check(_value)\n        End Function\n    End Class\n\n    Friend NotInheritable Class ConstNode\n        Inherits Node\n\n        Private ReadOnly _name As String\n\n        Public Sub New(name As String)\n            _name = name\n        End Sub\n\n        Public Overrides Function Eval(ctx As EvalContext) As Double\n            Select Case _name\n                Case \"pi\"\n                    Return Math.PI\n                Case \"e\"\n                    Return Math.E\n                Case \"tau\"\n                    Return Math.Tau\n                Case \"phi\"\n                    Return (1.0 + Math.Sqrt(5.0)) / 2.0\n                Case \"ans\"\n                    Return ctx.Ans\n                Case Else\n                    Throw New CalcException(\"syntax\")\n            End Select\n        End Function\n    End Class\n\n    Friend NotInheritable Class UnaryNode\n        Inherits Node\n\n        Private ReadOnly _op As Char\n        Private ReadOnly _child As Node\n\n        Public Sub New(op As Char, child As Node)\n            _op = op\n            _child = child\n        End Sub\n\n        Public Overrides Function Eval(ctx As EvalContext) As Double\n            Dim v As Double = _child.Eval(ctx)\n            If _op = \"-\"c Then\n                Return CalcMath.Check(-v)\n            End If\n            Return v\n        End Function\n    End Class\n\n    Friend NotInheritable Class BinaryNode\n        Inherits Node\n\n        Private ReadOnly _op As String\n        Private ReadOnly _left As Node\n        Private ReadOnly _right As Node\n\n        Public Sub New(op As String, left As Node, right As Node)\n            _op = op\n            _left = left\n            _right = right\n        End Sub\n\n        Public Overrides Function Eval(ctx As EvalContext) As Double\n            Dim a As Double = _left.Eval(ctx)\n            Dim b As Double = _right.Eval(ctx)\n\n            Select Case _op\n                Case \"+\"\n                    Return CalcMath.Check(a + b)\n                Case \"-\"\n                    Return CalcMath.Check(a - b)\n                Case \"*\"\n                    Return CalcMath.Check(a * b)\n                Case \"/\"\n                    If b = 0.0 Then\n                        Throw New CalcException(\"division by zero\")\n                    End If\n                    Return CalcMath.Check(a / b)\n                Case \"mod\"\n                    If b = 0.0 Then\n                        Throw New CalcException(\"division by zero\")\n                    End If\n                    Return CalcMath.Check(a Mod b)\n                Case \"^\"\n                    If a = 0.0 Then\n                        If b = 0.0 Then\n                            Return 1.0\n                        End If\n                        If b < 0.0 Then\n                            Throw New CalcException(\"domain\")\n                        End If\n                    End If\n                    If a < 0.0 AndAlso Math.Floor(b) <> b Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(Math.Pow(a, b))\n                Case Else\n                    Throw New CalcException(\"syntax\")\n            End Select\n        End Function\n    End Class\n\n    Friend NotInheritable Class PostfixNode\n        Inherits Node\n\n        Private ReadOnly _op As Char\n        Private ReadOnly _child As Node\n\n        Public Sub New(op As Char, child As Node)\n            _op = op\n            _child = child\n        End Sub\n\n        Public Overrides Function Eval(ctx As EvalContext) As Double\n            Dim v As Double = _child.Eval(ctx)\n\n            If _op = \"%\"c Then\n                Return CalcMath.Check(v / 100.0)\n            End If\n\n            ' Factorial\n            If v < 0.0 OrElse v <> Math.Floor(v) Then\n                Throw New CalcException(\"domain\")\n            End If\n            If v > 170.0 Then\n                Throw New CalcException(\"overflow\")\n            End If\n            Dim result As Double = 1.0\n            Dim n As Integer = CInt(v)\n            For k As Integer = 2 To n\n                result *= k\n            Next\n            Return CalcMath.Check(result)\n        End Function\n    End Class\n\n    Friend NotInheritable Class FuncNode\n        Inherits Node\n\n        Private ReadOnly _name As String\n        Private ReadOnly _arg As Node\n\n        Public Sub New(name As String, arg As Node)\n            _name = name\n            _arg = arg\n        End Sub\n\n        Private Shared Function ToRad(v As Double, ctx As EvalContext) As Double\n            If ctx.Deg Then\n                Return v * Math.PI / 180.0\n            End If\n            Return v\n        End Function\n\n        Private Shared Function FromRad(v As Double, ctx As EvalContext) As Double\n            If ctx.Deg Then\n                Return v * 180.0 / Math.PI\n            End If\n            Return v\n        End Function\n\n        Public Overrides Function Eval(ctx As EvalContext) As Double\n            Dim v As Double = _arg.Eval(ctx)\n\n            Select Case _name\n                Case \"sqrt\"\n                    If v < 0.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(Math.Sqrt(v))\n                Case \"cbrt\"\n                    Return CalcMath.Check(Math.Cbrt(v))\n                Case \"abs\"\n                    Return CalcMath.Check(Math.Abs(v))\n                Case \"ln\"\n                    If v <= 0.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(Math.Log(v))\n                Case \"log\"\n                    If v <= 0.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(Math.Log10(v))\n                Case \"log2\"\n                    If v <= 0.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(Math.Log2(v))\n                Case \"exp\"\n                    Return CalcMath.Check(Math.Exp(v))\n                Case \"sin\"\n                    Return CalcMath.Check(Math.Sin(ToRad(v, ctx)))\n                Case \"cos\"\n                    Return CalcMath.Check(Math.Cos(ToRad(v, ctx)))\n                Case \"tan\"\n                    Return CalcMath.Check(Math.Tan(ToRad(v, ctx)))\n                Case \"asin\"\n                    If v < -1.0 OrElse v > 1.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(FromRad(Math.Asin(v), ctx))\n                Case \"acos\"\n                    If v < -1.0 OrElse v > 1.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(FromRad(Math.Acos(v), ctx))\n                Case \"atan\"\n                    Return CalcMath.Check(FromRad(Math.Atan(v), ctx))\n                Case \"sinh\"\n                    Return CalcMath.Check(Math.Sinh(v))\n                Case \"cosh\"\n                    Return CalcMath.Check(Math.Cosh(v))\n                Case \"tanh\"\n                    Return CalcMath.Check(Math.Tanh(v))\n                Case \"asinh\"\n                    Return CalcMath.Check(Math.Asinh(v))\n                Case \"acosh\"\n                    If v < 1.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(Math.Acosh(v))\n                Case \"atanh\"\n                    If v <= -1.0 OrElse v >= 1.0 Then\n                        Throw New CalcException(\"domain\")\n                    End If\n                    Return CalcMath.Check(Math.Atanh(v))\n                Case \"floor\"\n                    Return CalcMath.Check(Math.Floor(v))\n                Case \"ceil\"\n                    Return CalcMath.Check(Math.Ceiling(v))\n                Case \"round\"\n                    Return CalcMath.Check(Math.Round(v, MidpointRounding.AwayFromZero))\n                Case Else\n                    Throw New CalcException(\"syntax\")\n            End Select\n        End Function\n    End Class\n\n    Friend NotInheritable Class Parser\n        Private Shared ReadOnly ConstantNames As New HashSet(Of String) From {\n            \"pi\", \"e\", \"tau\", \"phi\", \"ans\"\n        }\n\n        Private Shared ReadOnly FunctionNames As New HashSet(Of String) From {\n            \"sqrt\", \"cbrt\", \"abs\", \"ln\", \"log\", \"log2\", \"exp\",\n            \"sin\", \"cos\", \"tan\", \"asin\", \"acos\", \"atan\",\n            \"sinh\", \"cosh\", \"tanh\", \"asinh\", \"acosh\", \"atanh\",\n            \"floor\", \"ceil\", \"round\"\n        }\n\n        Private ReadOnly _tokens As List(Of Token)\n        Private _pos As Integer\n\n        Public Sub New(tokens As List(Of Token))\n            _tokens = tokens\n        End Sub\n\n        Private ReadOnly Property Current As Token\n            Get\n                Return _tokens(_pos)\n            End Get\n        End Property\n\n        Private Sub Advance()\n            _pos += 1\n        End Sub\n\n        Private Shared Function SyntaxError() As CalcException\n            Return New CalcException(\"syntax\")\n        End Function\n\n        Private Shared Function IsImplicitStart(t As Token) As Boolean\n            If t.Type = TokType.LParen Then\n                Return True\n            End If\n            If t.Type = TokType.Ident Then\n                If t.Text = \"mod\" Then\n                    Return False\n                End If\n                Return ConstantNames.Contains(t.Text) OrElse FunctionNames.Contains(t.Text)\n            End If\n            Return False\n        End Function\n\n        Public Function Parse() As Node\n            If Current.Type = TokType.Eof Then\n                Throw SyntaxError()\n            End If\n            Dim expr As Node = ParseExpr()\n            If Current.Type <> TokType.Eof Then\n                Throw SyntaxError()\n            End If\n            Return expr\n        End Function\n\n        Private Function ParseExpr() As Node\n            Dim left As Node = ParseTerm()\n            While Current.Type = TokType.Plus OrElse Current.Type = TokType.Minus\n                Dim op As String = If(Current.Type = TokType.Plus, \"+\", \"-\")\n                Advance()\n                Dim right As Node = ParseTerm()\n                left = New BinaryNode(op, left, right)\n            End While\n            Return left\n        End Function\n\n        Private Function ParseTerm() As Node\n            Dim left As Node = ParseUnary()\n            While True\n                If Current.Type = TokType.Star Then\n                    Advance()\n                    left = New BinaryNode(\"*\", left, ParseUnary())\n                ElseIf Current.Type = TokType.Slash Then\n                    Advance()\n                    left = New BinaryNode(\"/\", left, ParseUnary())\n                ElseIf Current.Type = TokType.Ident AndAlso Current.Text = \"mod\" Then\n                    Advance()\n                    left = New BinaryNode(\"mod\", left, ParseUnary())\n                ElseIf IsImplicitStart(Current) Then\n                    left = New BinaryNode(\"*\", left, ParseUnary())\n                Else\n                    Exit While\n                End If\n            End While\n            Return left\n        End Function\n\n        Private Function ParseUnary() As Node\n            If Current.Type = TokType.Plus Then\n                Advance()\n                Return New UnaryNode(\"+\"c, ParseUnary())\n            End If\n            If Current.Type = TokType.Minus Then\n                Advance()\n                Return New UnaryNode(\"-\"c, ParseUnary())\n            End If\n            Return ParsePower()\n        End Function\n\n        Private Function ParsePower() As Node\n            Dim left As Node = ParsePostfix()\n            If Current.Type = TokType.Caret Then\n                Advance()\n                Dim right As Node = ParseUnary()\n                Return New BinaryNode(\"^\", left, right)\n            End If\n            Return left\n        End Function\n\n        Private Function ParsePostfix() As Node\n            Dim node As Node = ParsePrimary()\n            While Current.Type = TokType.Bang OrElse Current.Type = TokType.Percent\n                Dim op As Char = If(Current.Type = TokType.Bang, \"!\"c, \"%\"c)\n                Advance()\n                node = New PostfixNode(op, node)\n            End While\n            Return node\n        End Function\n\n        Private Function ParsePrimary() As Node\n            If Current.Type = TokType.Number Then\n                Dim v As Double = Current.Value\n                Advance()\n                Return New NumberNode(v)\n            End If\n\n            If Current.Type = TokType.LParen Then\n                Advance()\n                Dim inner As Node = ParseExpr()\n                If Current.Type <> TokType.RParen Then\n                    Throw SyntaxError()\n                End If\n                Advance()\n                Return inner\n            End If\n\n            If Current.Type = TokType.Ident Then\n                Dim name As String = Current.Text\n                If ConstantNames.Contains(name) Then\n                    Advance()\n                    Return New ConstNode(name)\n                End If\n                If FunctionNames.Contains(name) Then\n                    Advance()\n                    If Current.Type <> TokType.LParen Then\n                        Throw SyntaxError()\n                    End If\n                    Advance()\n                    Dim arg As Node = ParseExpr()\n                    If Current.Type <> TokType.RParen Then\n                        Throw SyntaxError()\n                    End If\n                    Advance()\n                    Return New FuncNode(name, arg)\n                End If\n                Throw SyntaxError()\n            End If\n\n            Throw SyntaxError()\n        End Function\n    End Class\n\n    Friend NotInheritable Class CalcMath\n        Private Sub New()\n        End Sub\n\n        Public Shared Function Check(v As Double) As Double\n            If Double.IsNaN(v) OrElse Double.IsInfinity(v) Then\n                Throw New CalcException(\"overflow\")\n            End If\n            If v = 0.0 Then\n                Return 0.0\n            End If\n            Return v\n        End Function\n    End Class\n\n    Public Module Program\n\n        Private Function Evaluate(expr As String, deg As Boolean, ans As Double) As Double\n            Dim tokens As List(Of Token) = Tokenizer.Tokenize(expr)\n            Dim parser As New Parser(tokens)\n            Dim root As Node = parser.Parse()\n            Dim ctx As New EvalContext With {.Deg = deg, .Ans = ans}\n            Return CalcMath.Check(root.Eval(ctx))\n        End Function\n\n        Private Function FormatNumber(v As Double) As String\n            If v = 0.0 Then\n                Return \"0\"\n            End If\n            Return v.ToString(\"R\", CultureInfo.InvariantCulture)\n        End Function\n\n        Private Function TryParseNumber(s As String, ByRef value As Double) As Boolean\n            Return Double.TryParse(s, NumberStyles.Float, CultureInfo.InvariantCulture, value)\n        End Function\n\n        Private Function RunStdin(deg As Boolean, ans As Double) As Integer\n            Dim line As String = Console.In.ReadLine()\n            While line IsNot Nothing\n                Dim trimmed As String = line.Trim()\n                If trimmed.Length = 0 Then\n                    Exit While\n                End If\n\n                If trimmed.StartsWith(\"#\", StringComparison.Ordinal) Then\n                    Dim parts As String() = trimmed.Split(New Char() {}, StringSplitOptions.RemoveEmptyEntries)\n                    If parts.Length > 0 Then\n                        Select Case parts(0)\n                            Case \"#deg\"\n                                deg = True\n                            Case \"#rad\"\n                                deg = False\n                            Case \"#ans\"\n                                Dim parsed As Double\n                                If parts.Length >= 2 AndAlso TryParseNumber(parts(1), parsed) Then\n                                    ans = parsed\n                                End If\n                        End Select\n                    End If\n                Else\n                    Try\n                        Dim result As Double = Evaluate(trimmed, deg, ans)\n                        Console.WriteLine(FormatNumber(result))\n                        ans = result\n                    Catch ex As CalcException\n                        Console.WriteLine(\"Error: \" & ex.Kind)\n                    End Try\n                End If\n\n                line = Console.In.ReadLine()\n            End While\n            Return 0\n        End Function\n\n        Public Function Main(args As String()) As Integer\n            Dim deg As Boolean = False\n            Dim ans As Double = 0.0\n            Dim expr As String = Nothing\n            Dim hasExpr As Boolean = False\n            Dim showHelp As Boolean = False\n\n            Dim i As Integer = 0\n            While i < args.Length\n                Dim a As String = args(i)\n                If a = \"--deg\" Then\n                    deg = True\n                ElseIf a = \"--rad\" Then\n                    deg = False\n                ElseIf a = \"--ans\" Then\n                    If i + 1 >= args.Length Then\n                        Console.Error.WriteLine(\"Error: syntax\")\n                        Return 1\n                    End If\n                    i += 1\n                    Dim parsed As Double\n                    If Not TryParseNumber(args(i), parsed) Then\n                        Console.Error.WriteLine(\"Error: syntax\")\n                        Return 1\n                    End If\n                    ans = parsed\n                ElseIf a = \"--help\" OrElse a = \"-h\" Then\n                    showHelp = True\n                Else\n                    If hasExpr Then\n                        Console.Error.WriteLine(\"Error: syntax\")\n                        Return 1\n                    End If\n                    expr = a\n                    hasExpr = True\n                End If\n                i += 1\n            End While\n\n            If showHelp AndAlso Not hasExpr Then\n                Console.WriteLine(\"Usage: calc [--deg] [--rad] [--ans N] [expr]\")\n                Return 0\n            End If\n\n            If Not hasExpr Then\n                Return RunStdin(deg, ans)\n            End If\n\n            Try\n                Dim result As Double = Evaluate(expr, deg, ans)\n                Console.WriteLine(FormatNumber(result))\n                Return 0\n            Catch ex As CalcException\n                Console.Error.WriteLine(\"Error: \" & ex.Kind)\n                Return 1\n            End Try\n        End Function\n\n    End Module\n\nEnd Namespace\n",
    "notes": "",
    "web": {
      "browser": null,
      "piston": null,
      "tio": "vb",
      "local": "vbnet"
    },
    "supported": [
      "arithmetic",
      "precedence",
      "implicit",
      "postfix",
      "functions",
      "trigonometry",
      "constants",
      "errors",
      "ans"
    ],
    "runnable": true,
    "command": "dotnet out/calc.dll",
    "reason": "",
    "passed": 186,
    "failed": 0,
    "skipped": 0,
    "ok": true,
    "categories": {
      "arithmetic": {
        "supported": true,
        "total": 16,
        "passed": 16,
        "failed": 0,
        "skipped": 0
      },
      "precedence": {
        "supported": true,
        "total": 14,
        "passed": 14,
        "failed": 0,
        "skipped": 0
      },
      "implicit": {
        "supported": true,
        "total": 10,
        "passed": 10,
        "failed": 0,
        "skipped": 0
      },
      "postfix": {
        "supported": true,
        "total": 9,
        "passed": 9,
        "failed": 0,
        "skipped": 0
      },
      "functions": {
        "supported": true,
        "total": 28,
        "passed": 28,
        "failed": 0,
        "skipped": 0
      },
      "trigonometry": {
        "supported": true,
        "total": 17,
        "passed": 17,
        "failed": 0,
        "skipped": 0
      },
      "constants": {
        "supported": true,
        "total": 7,
        "passed": 7,
        "failed": 0,
        "skipped": 0
      },
      "errors": {
        "supported": true,
        "total": 29,
        "passed": 29,
        "failed": 0,
        "skipped": 0
      },
      "ans": {
        "supported": true,
        "total": 6,
        "passed": 6,
        "failed": 0,
        "skipped": 0
      },
      "randomized": {
        "supported": true,
        "total": 50,
        "passed": 50,
        "failed": 0,
        "skipped": 0
      }
    }
  }
];
