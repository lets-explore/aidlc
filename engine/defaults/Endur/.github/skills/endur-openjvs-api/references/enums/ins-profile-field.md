# INS_PROFILE_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_PROFILE_FIELD extends java.lang.Enum< INS_PROFILE_FIELD >`

No class-level description documented.

## Constants

- `NUM_PROFILE_FIELDS`
- `PROFILE_CVIDX4PYMT`
- `PROFILE_DCF`
- `PROFILE_DF`
- `PROFILE_EFF_PSTART`
- `PROFILE_EFF_RSTART`
- `PROFILE_END_DATE`
- `PROFILE_FLOAT_SPD`
- `PROFILE_FLOAT_SPD_STATUS`
- `PROFILE_LEN`
- `PROFILE_NOTNL`
- `PROFILE_NOTNL_STATUS`
- `PROFILE_NUM_DAYS`
- `PROFILE_PV`
- `PROFILE_PYMT`
- `PROFILE_PYMT_DATE`
- `PROFILE_PYMT_INT_RATIO`
- `PROFILE_RATE`
- `PROFILE_RATE_DTMN_DATE`
- `PROFILE_RATE_STATUS`
- `PROFILE_RLSEG`
- `PROFILE_RSTIDX`
- `PROFILE_START_DATE`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_PROFILE_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_PROFILE_FIELD c : INS_PROFILE_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_PROFILE_FIELD valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static INS_PROFILE_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_PROFILE_FIELD c : INS_PROFILE_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_PROFILE_FIELD.html`, `INS_PROFILE_FIELD_1.html`
