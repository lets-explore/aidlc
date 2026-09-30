# OPTION_EXERCISE_ACTION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OPTION_EXERCISE_ACTION extends java.lang.Enum< OPTION_EXERCISE_ACTION >`

No class-level description documented.

## Constants

- `ACTION_CREDIT_EVENT`
- `ACTION_EXERCISE`
- `ACTION_EXPIRE`
- `ACTION_FIX_FINAL_PRICE`
- `ACTION_KNOCK_IN`
- `ACTION_KNOCK_OUT`
- `ACTION_NONE`
- `ACTION_NUM_OPTION_EXERCISE_ACTIONS_PLUS_ONE`
- `ACTION_START_VAL`

## Constructors

None documented.

## Methods

### `values`

```java
public static OPTION_EXERCISE_ACTION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OPTION_EXERCISE_ACTION c : OPTION_EXERCISE_ACTION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OPTION_EXERCISE_ACTION valueOf(java.lang.String name)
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
public static OPTION_EXERCISE_ACTION fromInt(int id)
```

No description documented.

## Source examples

```java
for (OPTION_EXERCISE_ACTION c : OPTION_EXERCISE_ACTION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OPTION_EXERCISE_ACTION.html`, `OPTION_EXERCISE_ACTION_1.html`
