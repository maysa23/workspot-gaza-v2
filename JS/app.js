const { createApp, ref, computed, watch, onMounted } = Vue;

const STORAGE_KEY = "workspot_gaza_v2_state";

const generateTicketCode = () => {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `WS-${num}`;
};

createApp({
  setup() {
    const spaces = ref(
      typeof WORKSPACES_DATA !== "undefined" ? WORKSPACES_DATA : []
    );
    const bookings = ref([]);
    const darkMode = ref(false);

    const searchQuery = ref("");
    const selectedArea = ref("all");
    const onlyAvailable = ref(false);
    const selectedCategory = ref("all");
    const viewMode = ref("grid");
    const sortBy = ref("available");

    const activeSpace = ref(null);
    const selectedSeatId = ref(null);
    const guestName = ref("");
    const showMyBookings = ref(false);

    const toastMessage = ref("");
    let toastTimer = null;

    const showToast = (message) => {
      toastMessage.value = message;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastMessage.value = "";
      }, 3000);
    };

    const applyTheme = () => {
      const mode = darkMode.value ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", mode);
      document.body.classList.toggle("theme-dark", darkMode.value);
    };

    const toggleDarkMode = () => {
      darkMode.value = !darkMode.value;
      applyTheme();
      showToast(darkMode.value ? "تم تفعيل الوضع الليلي" : "تم تفعيل الوضع النهاري");
    };

    const areas = computed(() => {
      return [...new Set(spaces.value.map((s) => s.area))];
    });

    const availableCount = (space) => {
      return space.seats.filter((seat) => !seat.taken).length;
    };

    const totalAvailableSeats = computed(() => {
      return spaces.value.reduce((sum, space) => sum + availableCount(space), 0);
    });

    const stablePowerCount = computed(() => {
      return spaces.value.filter((s) => s.power === "مستقرة").length;
    });

    const occupancyPercent = (space) => {
      const taken = space.seats.filter((seat) => seat.taken).length;
      return Math.round((taken / space.seats.length) * 100);
    };

    const filteredSpaces = computed(() => {
      const q = searchQuery.value.trim().toLowerCase();

      const list = spaces.value.filter((space) => {
        const matchesQuery =
          !q ||
          space.name.toLowerCase().includes(q) ||
          space.area.toLowerCase().includes(q);
        const matchesArea =
          selectedArea.value === "all" || space.area === selectedArea.value;
        const matchesAvail = !onlyAvailable.value || availableCount(space) > 0;

        let matchesCategory = true;
        if (selectedCategory.value === "incubator") {
          matchesCategory = space.pricePerHour === 0;
        } else if (selectedCategory.value === "demo") {
          matchesCategory = space.pricePerHour > 0;
        } else if (selectedCategory.value === "quiet") {
          matchesCategory = Boolean(space.quiet);
        }

        return matchesQuery && matchesArea && matchesAvail && matchesCategory;
      });

      return [...list].sort((a, b) => {
        if (sortBy.value === "price-asc") {
          return (a.pricePerHour ?? 0) - (b.pricePerHour ?? 0);
        }
        return availableCount(b) - availableCount(a);
      });
    });

    const marqueeSpaces = computed(() => {
      const list = filteredSpaces.value;
      return list.length ? [...list, ...list] : [];
    });

    const openSpace = (space) => {
      activeSpace.value = space;
      selectedSeatId.value = null;
      guestName.value = "";
    };

    const confirmBooking = () => {
      if (!activeSpace.value || !selectedSeatId.value || !guestName.value.trim()) {
        return;
      }

      const seat = activeSpace.value.seats.find(
        (s) => s.id === selectedSeatId.value && !s.taken
      );
      if (!seat) return;

      seat.taken = true;

      const bookedSpaceName = activeSpace.value.name;
      const bookedSeatLabel = seat.label;
      const code = generateTicketCode();

      bookings.value.unshift({
        id: Date.now(),
        code,
        spaceId: activeSpace.value.id,
        spaceName: bookedSpaceName,
        seatId: seat.id,
        seatLabel: bookedSeatLabel,
        guestName: guestName.value.trim()
      });

      activeSpace.value = null;
      selectedSeatId.value = null;
      guestName.value = "";

      showToast(`تم تأكيد حجز المقعد ${bookedSeatLabel} (${code}) ✓`);
    };

    const copyTicketCode = async (code) => {
      try {
        await navigator.clipboard.writeText(code);
        showToast(`تم نسخ كود التذكرة ${code}`);
      } catch {
        showToast(`كود التذكرة: ${code}`);
      }
    };

    const cancelBooking = (bookingId) => {
      const idx = bookings.value.findIndex((b) => b.id === bookingId);
      if (idx === -1) return;

      const booking = bookings.value[idx];
      const space = spaces.value.find((s) => s.id === booking.spaceId);
      if (space) {
        const seat = space.seats.find((s) => s.id === booking.seatId);
        if (seat) seat.taken = false;
      }

      bookings.value.splice(idx, 1);
      showToast(`تم إلغاء حجز المقعد ${booking.seatLabel}`);
    };

    const resetFilters = () => {
      searchQuery.value = "";
      selectedArea.value = "all";
      onlyAvailable.value = false;
      selectedCategory.value = "all";
      sortBy.value = "available";
      showToast("تمت إعادة ضبط الفلاتر");
    };

    const persistState = () => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            bookings: bookings.value,
            darkMode: darkMode.value
          })
        );
      } catch (e) {
        console.warn("Failed to save state:", e);
      }
    };

    onMounted(() => {
      applyTheme();
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return;
        const parsed = JSON.parse(saved);

        if (typeof parsed.darkMode === "boolean") {
          darkMode.value = parsed.darkMode;
          applyTheme();
        }

        if (Array.isArray(parsed.bookings)) {
          bookings.value = parsed.bookings.map((b) => ({
            ...b,
            code: b.code || generateTicketCode()
          }));
          bookings.value.forEach((b) => {
            const space = spaces.value.find((s) => s.id === b.spaceId);
            const seat = space?.seats.find((s) => s.id === b.seatId);
            if (seat) seat.taken = true;
          });
        }
      } catch (e) {
        console.warn("Failed to restore state:", e);
      }
    });

    watch([bookings, darkMode], persistState, { deep: true });

    return {
      spaces,
      bookings,
      darkMode,
      searchQuery,
      selectedArea,
      onlyAvailable,
      selectedCategory,
      viewMode,
      sortBy,
      areas,
      filteredSpaces,
      marqueeSpaces,
      totalAvailableSeats,
      stablePowerCount,
      availableCount,
      occupancyPercent,
      activeSpace,
      selectedSeatId,
      guestName,
      showMyBookings,
      toastMessage,
      toggleDarkMode,
      openSpace,
      confirmBooking,
      copyTicketCode,
      cancelBooking,
      resetFilters
    };
  }
}).mount("#app");