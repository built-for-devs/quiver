# Method detail

## Sample size per variant

For a proportion measure at 80% power and a two-sided 5% test, per variant:

```
n = 16 * p * (1 - p) / d^2
```

`p` is the baseline rate, `d` the minimum effect as an absolute difference. Worked example: baseline signup rate 4% (p = 0.04), minimum effect 1 point (d = 0.01): n = 16 * 0.04 * 0.96 / 0.0001 = 6,144 per variant. At 2,000 eligible visitors a week split in two, each variant gets 1,000 a week, so 7 weeks. Eight weeks is the ceiling; above it, do not run the test.

For a measure that is a mean (time to first value in minutes), use `n = 16 * s^2 / d^2` with `s` the standard deviation from the last eight weeks of readings.

## Read-out arithmetic

Two-proportion test with a 95% interval on the difference. Save as `readout.py` outside the project and run `python3 readout.py`.

```python
from math import sqrt, erf

def sample_size_per_arm(baseline, absolute_lift):
    return round(16 * baseline * (1 - baseline) / absolute_lift ** 2)

def two_proportion_z(conv_a, n_a, conv_b, n_b):
    p_a, p_b = conv_a / n_a, conv_b / n_b
    pooled = (conv_a + conv_b) / (n_a + n_b)
    se = sqrt(pooled * (1 - pooled) * (1 / n_a + 1 / n_b))
    z = (p_b - p_a) / se
    p_value = 2 * (1 - 0.5 * (1 + erf(abs(z) / sqrt(2))))
    se_diff = sqrt(p_a * (1 - p_a) / n_a + p_b * (1 - p_b) / n_b)
    low, high = (p_b - p_a) - 1.96 * se_diff, (p_b - p_a) + 1.96 * se_diff
    return {"lift": p_b - p_a, "z": z, "p_value": p_value, "ci95": (low, high)}

print(sample_size_per_arm(0.04, 0.01))
print(two_proportion_z(250, 6200, 301, 6190))
```

The two prints give `6144` and a lift of 0.0083 (0.83 points) with a 95% interval of 0.0010 to 0.0156 and p = 0.025. With a minimum effect of 1 point and the rule "ship if the interval is above zero and the guardrail holds", the call is ship. The interval's lower end is 0.10 points, below the minimum effect, so the record says the lift is real but may be smaller than hoped, and names the measure to watch after rollout.

## Calls

| Interval on the lift | Guardrail | Call |
|---|---|---|
| entirely above zero | holds | ship |
| entirely below the minimum effect and containing zero | holds | keep control; the test could not see an effect as large as the minimum |
| entirely below zero | any | keep control |
| any | falls past its stated limit | keep control, whatever the primary measure did |
| crosses zero and the minimum effect | holds | inconclusive |

## Sample ratio check

Planned split 50/50, actual 6,200 and 6,190: ratio 50.04%, fine. A gap above 1 percentage point means assignment or logging is broken; the result is not read.
